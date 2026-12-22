"use client";

import { Minus, Plus, ScanLine, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { shopNav } from "@/components/blocks/shop-nav";
import { AppShell } from "@/components/ui/app-shell";
import { BarcodeInput } from "@/components/ui/barcode-input";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Segmented } from "@/components/ui/choice";
import { TBody, Table, Td, Th, THead, Tr } from "@/components/ui/data-table";
import { EmptyState } from "@/components/ui/empty-state";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";
import { formatMoney } from "@/lib/format";

/** Prices are whole paise, so no float touches money. */
const ITEMS = [
  { code: "8901234567894", name: "Paracetamol 650 mg", pack: "Strip of 15", paise: 3150 },
  { code: "8901234500018", name: "Cetirizine 10 mg", pack: "Strip of 10", paise: 1860 },
  { code: "8901234500025", name: "ORS sachet", pack: "21 g", paise: 2100 },
  { code: "8901234500032", name: "Pantoprazole 40 mg", pack: "Strip of 15", paise: 12800 },
];
type Line = (typeof ITEMS)[number] & { qty: number };

/** An exact code first, then names that start with the text, then names that contain it. */
function findItem(text: string) {
  const t = text.toLowerCase();
  return ITEMS.find((i) => i.code === t) ?? ITEMS.find((i) => i.name.toLowerCase().startsWith(t)) ?? ITEMS.find((i) => i.name.toLowerCase().includes(t));
}

const rupees = (paise: number) => formatMoney(`${Math.trunc(paise / 100)}.${String(paise % 100).padStart(2, "0")}`);

export default function PosCounter() {
  const [lines, setLines] = useState<Line[]>([
    { ...ITEMS[0]!, qty: 2 },
    { ...ITEMS[2]!, qty: 4 },
  ]);
  const [discount, setDiscount] = useState("0");
  const [pay, setPay] = useState("upi");
  const [note, setNote] = useState<{ tone: "critical" | "success"; text: string } | null>(null);
  const search = useRef<HTMLInputElement>(null);
  const customer = useRef<HTMLInputElement>(null);
  const discountBox = useRef<HTMLInputElement>(null);

  const subtotal = lines.reduce((sum, l) => sum + l.paise * l.qty, 0);
  const percent = Math.min(100, Math.max(0, Number.parseInt(discount, 10) || 0));
  const off = Math.round((subtotal * percent) / 100);

  const add = (item: (typeof ITEMS)[number] | undefined, typed: string) => {
    if (!item) return setNote({ tone: "critical", text: `No item matches “${typed}”. Check the code or search by name.` });
    setNote(null);
    setLines((all) => (all.some((l) => l.code === item.code) ? all.map((l) => (l.code === item.code ? { ...l, qty: l.qty + 1 } : l)) : [...all, { ...item, qty: 1 }]));
    if (search.current) search.current.value = "";
  };
  const setQty = (code: string, qty: number) => {
    setLines((all) => all.flatMap((l) => (l.code !== code ? [l] : qty > 0 ? [{ ...l, qty }] : [])));
    search.current?.focus();
  };
  const save = () => {
    if (lines.length === 0) return;
    setNote({ tone: "success", text: `Bill saved for ${rupees(subtotal - off)}.` });
    setLines([]);
    setDiscount("0");
    search.current?.focus();
  };

  // The listener is set once and always calls the newest `save`.
  const saveRef = useRef(save);
  useEffect(() => {
    saveRef.current = save;
  });
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const run = { F2: () => search.current?.focus(), F3: () => customer.current?.focus(), F8: () => discountBox.current?.select(), F10: () => !e.repeat && saveRef.current() }[e.key];
      if (!run) return;
      e.preventDefault();
      run();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AppShell brand="Counter" nav={shopNav} current="/view/pos-counter" width="full" defaultExpanded={false}>
      <h1 className="sr-only">Counter</h1>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,7fr)_minmax(280px,3fr)]">
        <section aria-label="Items" className="flex min-w-0 flex-col gap-3">
          <BarcodeInput
            ref={search}
            aria-label="Item"
            prefix={<ScanLine aria-hidden className="size-4" />}
            suffix={<Kbd className="mr-1.5">F2</Kbd>}
            placeholder="Scan a pack, or type a name and press Enter"
            onScan={(code) => add(ITEMS.find((i) => i.code === code), code)}
            onSubmitText={(t) => add(findItem(t), t)}
          />
          {note && <Callout tone={note.tone}>{note.text}</Callout>}
          {lines.length === 0 ? (
            <EmptyState className="rounded-tile shadow-[inset_0_0_0_1px_var(--line)]" title="Scan the first item to start a bill." />
          ) : (
            <Table aria-label="Bill lines">
              <THead>
                <tr>
                  <Th>Item</Th>
                  <Th className="text-center">Qty</Th>
                  <Th numeric>Rate</Th>
                  <Th numeric>Amount</Th>
                  <Th>
                    <span className="sr-only">Remove</span>
                  </Th>
                </tr>
              </THead>
              <TBody>
                {lines.map((l) => (
                  <Tr key={l.code}>
                    <Td className="py-2">
                      <span className="block font-medium">{l.name}</span>
                      <span className="text-[12.5px] text-ink-3">{l.pack}</span>
                    </Td>
                    <Td>
                      <span className="flex items-center justify-center gap-1">
                        <Button variant="ghost" size="icon" aria-label={`One less ${l.name}`} onClick={() => setQty(l.code, l.qty - 1)}>
                          <Minus aria-hidden className="size-3.5" />
                        </Button>
                        <span className="w-7 text-center font-mono tabular-nums">{l.qty}</span>
                        <Button variant="ghost" size="icon" aria-label={`One more ${l.name}`} onClick={() => setQty(l.code, l.qty + 1)}>
                          <Plus aria-hidden className="size-3.5" />
                        </Button>
                      </span>
                    </Td>
                    <Td numeric>{rupees(l.paise)}</Td>
                    <Td numeric>{rupees(l.paise * l.qty)}</Td>
                    <Td className="w-12 px-1">
                      <Button variant="ghost" size="icon" aria-label={`Remove ${l.name}`} onClick={() => setQty(l.code, 0)}>
                        <X aria-hidden className="size-4" />
                      </Button>
                    </Td>
                  </Tr>
                ))}
              </TBody>
            </Table>
          )}
        </section>

        <section aria-label="Payment" className="flex flex-col gap-4 self-start rounded-card bg-raised p-5 shadow-[inset_0_0_0_1px_var(--line)]">
          <Field label="Customer" optional>
            <Input ref={customer} placeholder="Name or mobile number" suffix={<Kbd className="mr-1.5">F3</Kbd>} />
          </Field>
          <Field label="Discount %">
            <Input ref={discountBox} inputMode="numeric" value={discount} onChange={(e) => setDiscount(e.target.value.replace(/\D/g, "").slice(0, 3))} suffix={<Kbd className="mr-1.5">F8</Kbd>} />
          </Field>
          <Field label="Paid by">
            <Segmented
              value={pay}
              onValueChange={setPay}
              options={[
                { value: "cash", label: "Cash" },
                { value: "upi", label: "UPI" },
                { value: "card", label: "Card" },
              ]}
            />
          </Field>
          <dl className="grid grid-cols-2 gap-y-2 border-t border-line pt-4 text-[13.5px]">
            <dt className="text-ink-3">Subtotal</dt>
            <dd className="text-right font-mono tabular-nums">{rupees(subtotal)}</dd>
            <dt className="text-ink-3">Discount</dt>
            <dd className="text-right font-mono tabular-nums">{off > 0 ? `−${rupees(off)}` : rupees(0)}</dd>
            <dt className="self-end font-medium">To pay</dt>
            <dd className="text-right text-[26px] font-semibold tabular-nums">{rupees(subtotal - off)}</dd>
          </dl>
          <Button size="lg" onClick={save} disabled={lines.length === 0}>
            Save bill <span className="font-mono text-[11px] opacity-70">F10</span>
          </Button>
        </section>
      </div>
    </AppShell>
  );
}
