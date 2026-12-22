"use client";

import { useState } from "react";
import { shopNav } from "@/components/blocks/shop-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Card } from "@/components/ui/card";
import { Combobox } from "@/components/ui/combobox";
import { DatePicker } from "@/components/ui/date-picker";
import { DocumentGrid } from "@/components/ui/document-grid";
import { Field } from "@/components/ui/field";
import { FormPage } from "@/components/ui/form-page";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { formatMoney } from "@/lib/format";

type Line = { id: number; item: string; batch: string; qty: string; rate: string };

const SUPPLIERS = [
  { value: "anbu", label: "Anbu Distributors" },
  { value: "kaveri", label: "Kaveri Medicals" },
  { value: "nila", label: "Nila Pharma Agencies" },
];

/** "28.5" as whole paise, or null when it isn't an amount. */
function toPaise(text: string): number | null {
  const m = /^(\d+)(?:\.(\d{1,2}))?$/.exec(text.trim());
  return m ? Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0")) : null;
}
const rupees = (paise: number) => formatMoney(`${Math.trunc(paise / 100)}.${String(paise % 100).padStart(2, "0")}`);
const amount = (l: Line) => (/^\d+$/.test(l.qty) ? Number(l.qty) * (toPaise(l.rate) ?? 0) : 0);

export default function PurchaseEntry() {
  const [supplier, setSupplier] = useState<string>();
  const [invoice, setInvoice] = useState("");
  const [date, setDate] = useState("2026-12-22");
  const [tried, setTried] = useState(false);
  const [saving, setSaving] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { id: 1, item: "Paracetamol 650 mg", batch: "A2291", qty: "50", rate: "22.40" },
    { id: 2, item: "Cetirizine 10 mg", batch: "C1180", qty: "100", rate: "11.75" },
  ]);
  const edit = (id: number, part: Partial<Line>) => setLines((all) => all.map((l) => (l.id === id ? { ...l, ...part } : l)));
  const total = lines.reduce((sum, l) => sum + amount(l), 0);
  const missing = !supplier || !invoice.trim();

  return (
    <AppShell brand="Counter" nav={shopNav} current="/view/purchase-entry">
      <FormPage
        eyebrow="Purchase"
        title="Purchase entry"
        description="Enter the supplier’s invoice as printed."
        error={tried && missing ? "Fill in the supplier and invoice number to save." : undefined}
        submitLabel="Save purchase"
        saving={saving}
        onSubmit={(e) => {
          e.preventDefault();
          setTried(true);
          if (missing) return;
          setSaving(true);
          setTimeout(() => {
            setSaving(false);
            toast.success("Purchase saved.", { description: `Invoice ${invoice} for ${rupees(total)}` });
          }, 800);
        }}
      >
        <Card>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Supplier" required error={tried && !supplier ? "Choose a supplier." : undefined}>
              <Combobox value={supplier} onValueChange={setSupplier} options={SUPPLIERS} placeholder="Search suppliers" />
            </Field>
            <Field label="Invoice number" required error={tried && !invoice.trim() ? "Enter the invoice number." : undefined}>
              <Input value={invoice} onChange={(e) => setInvoice(e.target.value)} />
            </Field>
            <Field label="Invoice date" required>
              <DatePicker value={date} onChange={setDate} max="2026-12-22" />
            </Field>
          </div>
        </Card>
        <DocumentGrid
          label="Purchase lines"
          rows={lines}
          getKey={(l) => String(l.id)}
          onAddRow={() => setLines((all) => [...all, { id: Math.max(0, ...all.map((l) => l.id)) + 1, item: "", batch: "", qty: "", rate: "" }])}
          onRemoveRow={(i) => setLines((all) => all.filter((_, j) => j !== i))}
          columns={[
            { key: "item", header: "Item", cell: (l) => <Input aria-label="Item" value={l.item} onChange={(e) => edit(l.id, { item: e.target.value })} /> },
            { key: "batch", header: "Batch", width: "130px", cell: (l) => <Input aria-label="Batch" className="font-mono" value={l.batch} onChange={(e) => edit(l.id, { batch: e.target.value })} /> },
            { key: "qty", header: "Qty", width: "100px", numeric: true, cell: (l) => <Input aria-label="Quantity" inputMode="numeric" value={l.qty} onChange={(e) => edit(l.id, { qty: e.target.value })} /> },
            { key: "rate", header: "Rate", width: "120px", numeric: true, cell: (l) => <Input aria-label="Rate" inputMode="decimal" value={l.rate} onChange={(e) => edit(l.id, { rate: e.target.value })} /> },
            { key: "amount", header: "Amount", width: "130px", numeric: true, cell: (l) => <span className="block pr-2 text-right font-mono tabular-nums">{rupees(amount(l))}</span> },
          ]}
        />
        <p className="flex items-baseline justify-end gap-4">
          <span className="text-[13.5px] text-ink-3">Invoice total</span>
          <span className="text-[24px] font-semibold tabular-nums">{rupees(total)}</span>
        </p>
      </FormPage>
    </AppShell>
  );
}
