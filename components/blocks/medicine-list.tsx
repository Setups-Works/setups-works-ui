"use client";

import { Ellipsis, Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { shopNav } from "@/components/blocks/shop-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { DataTable, type SortState } from "@/components/ui/data-table";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ListPage } from "@/components/ui/list-page";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import { Pagination } from "@/components/ui/pagination";
import { SearchInput } from "@/components/ui/search-input";
import { Sheet } from "@/components/ui/sheet";
import { useConfirm } from "@/components/ui/use-confirm";
import { formatMoney } from "@/lib/format";

type Medicine = { id: number; name: string; pack: string; stock: number; mrp: string; expiry: string; soon?: boolean };

const START: Medicine[] = [
  ["Amoxicillin 500 mg", "Strip of 10", 84, "96.00", "08/27"],
  ["Atorvastatin 10 mg", "Strip of 15", 142, "118.50", "11/27"],
  ["Azithromycin 500 mg", "Strip of 3", 9, "72.00", "01/27", true],
  ["Cetirizine 10 mg", "Strip of 10", 210, "18.60", "05/28"],
  ["Domperidone 10 mg", "Strip of 10", 0, "34.20", "09/27"],
  ["Ibuprofen 400 mg", "Strip of 15", 65, "22.40", "02/28"],
  ["Metformin 500 mg", "Strip of 20", 320, "41.80", "06/28"],
  ["ORS sachet", "21 g sachet", 180, "21.00", "12/27"],
  ["Pantoprazole 40 mg", "Strip of 15", 12, "128.00", "01/27", true],
  ["Paracetamol 650 mg", "Strip of 15", 264, "31.50", "03/28"],
  ["Salbutamol inhaler", "200 doses", 7, "152.00", "10/27"],
  ["Telmisartan 40 mg", "Strip of 15", 98, "104.00", "07/28"],
].map(([name, pack, stock, mrp, expiry, soon], i) => ({ id: i + 1, name, pack, stock, mrp, expiry, soon }) as Medicine);

const SIZE = 8;
const LOW = 15;

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0) return <Badge tint="red">Out of stock</Badge>;
  if (stock < LOW) return <Badge tint="amber">Low stock</Badge>;
  return <span className="text-ink-3">In stock</span>;
}

export default function MedicineList() {
  const [items, setItems] = useState(START);
  const [query, setQuery] = useState("");
  const [show, setShow] = useState("all");
  const [sort, setSort] = useState<SortState>({ key: "name", direction: "asc" });
  const [page, setPage] = useState(0);
  const [editing, setEditing] = useState<Medicine | "new" | null>(null);
  const { ask, dialog } = useConfirm();

  const found = items
    .filter((m) => m.name.toLowerCase().includes(query.trim().toLowerCase()))
    .filter((m) => show === "all" || (show === "low" ? m.stock < LOW : m.soon))
    .sort((a, b) => (sort.key === "stock" ? a.stock - b.stock : a.name.localeCompare(b.name)) * (sort.direction === "asc" ? 1 : -1));
  const pages = Math.max(1, Math.ceil(found.length / SIZE));
  const at = Math.min(page, pages - 1);

  const remove = async (m: Medicine) => {
    if (await ask({ title: `Delete ${m.name}?`, description: "Past bills keep it. You can’t undo this.", confirmLabel: "Delete medicine", tone: "destructive" })) setItems((all) => all.filter((x) => x.id !== m.id));
  };

  return (
    <AppShell brand="Counter" nav={shopNav} current="/view/medicine-list">
      <ListPage
        title="Medicines"
        description="Every item you stock."
        actions={
          <Button onClick={() => setEditing("new")}>
            <Plus aria-hidden className="size-4" /> Add medicine
          </Button>
        }
        toolbar={
          <>
            <SearchInput
              value={query}
              onChange={(q) => {
                setQuery(q);
                setPage(0);
              }}
              label="Search medicines"
              placeholder="Search by name"
            />
            <Segmented
              aria-label="Show"
              value={show}
              onValueChange={(v) => {
                setShow(v);
                setPage(0);
              }}
              options={[
                { value: "all", label: "All" },
                { value: "low", label: "Low stock" },
                { value: "expiring", label: "Expiring soon" },
              ]}
            />
          </>
        }
        footer={<Pagination page={at} size={SIZE} totalItems={found.length} totalPages={pages} onPageChange={setPage} />}
      >
        <DataTable
          label="Medicines"
          rows={found.slice(at * SIZE, (at + 1) * SIZE)}
          getKey={(m) => String(m.id)}
          sort={sort}
          onSortChange={setSort}
          emptyTitle="No medicine matches."
          columns={[
            { key: "name", header: "Name", sortable: true, cell: (m) => <span className="font-medium">{m.name}</span> },
            { key: "pack", header: "Pack", cell: (m) => <span className="text-ink-2">{m.pack}</span> },
            { key: "status", header: "Status", cell: (m) => <StockBadge stock={m.stock} /> },
            { key: "expiry", header: "Expiry", cell: (m) => (m.soon ? <Badge tint="amber">Exp {m.expiry}</Badge> : <span className="font-mono text-[13px]">{m.expiry}</span>) },
            { key: "stock", header: "Stock", numeric: true, sortable: true, cell: (m) => m.stock },
            { key: "mrp", header: "MRP", numeric: true, cell: (m) => formatMoney(m.mrp) },
            {
              key: "actions",
              header: <span className="sr-only">Actions</span>,
              className: "w-12",
              cell: (m) => (
                <Menu>
                  <MenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label={`Actions for ${m.name}`}>
                      <Ellipsis aria-hidden className="size-4" />
                    </Button>
                  </MenuTrigger>
                  <MenuContent>
                    <MenuItem onSelect={() => setEditing(m)}>
                      <Pencil aria-hidden className="size-4 text-ink-3" /> Edit
                    </MenuItem>
                    <MenuItem tone="critical" onSelect={() => remove(m)}>
                      <Trash2 aria-hidden className="size-4" /> Delete
                    </MenuItem>
                  </MenuContent>
                </Menu>
              ),
            },
          ]}
        />
      </ListPage>
      {editing && (
        <MedicineSheet
          medicine={editing === "new" ? null : editing}
          onClose={() => setEditing(null)}
          onSave={(name, pack, mrp) => {
            setItems((all) =>
              editing === "new" ? [...all, { id: Math.max(0, ...all.map((m) => m.id)) + 1, name, pack, mrp, stock: 0, expiry: "—" }] : all.map((m) => (m.id === editing.id ? { ...m, name, pack, mrp } : m)),
            );
            setEditing(null);
          }}
        />
      )}
      {dialog}
    </AppShell>
  );
}

function MedicineSheet({ medicine, onClose, onSave }: { medicine: Medicine | null; onClose: () => void; onSave: (name: string, pack: string, mrp: string) => void }) {
  const [name, setName] = useState(medicine?.name ?? "");
  const [pack, setPack] = useState(medicine?.pack ?? "");
  const [mrp, setMrp] = useState(medicine?.mrp ?? "");
  const [tried, setTried] = useState(false);
  const badMrp = !/^\d+(\.\d{1,2})?$/.test(mrp);
  return (
    <Sheet open onOpenChange={(o) => !o && onClose()} title={medicine ? "Edit medicine" : "Add medicine"} description="Stock comes in through a purchase.">
      <form
        noValidate
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setTried(true);
          if (name.trim() && !badMrp) onSave(name.trim(), pack.trim(), mrp);
        }}
      >
        <Field label="Name" required error={tried && !name.trim() ? "Enter a name." : undefined}>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Pack" hint="For example, strip of 10.">
          <Input value={pack} onChange={(e) => setPack(e.target.value)} />
        </Field>
        <Field label="MRP" required error={tried && badMrp ? "Enter an amount, like 31.50." : undefined}>
          <Input prefix="₹" inputMode="decimal" value={mrp} onChange={(e) => setMrp(e.target.value)} />
        </Field>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Sheet>
  );
}
