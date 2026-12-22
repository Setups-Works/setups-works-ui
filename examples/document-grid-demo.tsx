"use client";

import { useState } from "react";
import { DocumentGrid } from "@/components/ui/document-grid";
import { Input } from "@/components/ui/input";

type Line = { id: number; item: string; qty: string; rate: string };

export default function DocumentGridDemo() {
  const [lines, setLines] = useState<Line[]>([
    { id: 1, item: "Paracetamol 650 mg", qty: "10", rate: "28.50" },
    { id: 2, item: "ORS sachet", qty: "24", rate: "19.00" },
  ]);
  const edit = (id: number, part: Partial<Line>) => setLines((all) => all.map((l) => (l.id === id ? { ...l, ...part } : l)));
  return (
    <div className="w-full">
      <DocumentGrid
        label="Purchase lines"
        rows={lines}
        getKey={(l) => String(l.id)}
        onAddRow={() => setLines((all) => [...all, { id: Math.max(0, ...all.map((l) => l.id)) + 1, item: "", qty: "", rate: "" }])}
        onRemoveRow={(i) => setLines((all) => all.filter((_, j) => j !== i))}
        columns={[
          { key: "item", header: "Item", cell: (l) => <Input aria-label="Item" value={l.item} onChange={(e) => edit(l.id, { item: e.target.value })} /> },
          { key: "qty", header: "Qty", width: "110px", numeric: true, cell: (l) => <Input aria-label="Quantity" inputMode="numeric" value={l.qty} onChange={(e) => edit(l.id, { qty: e.target.value })} /> },
          { key: "rate", header: "Rate", width: "130px", numeric: true, cell: (l) => <Input aria-label="Rate" inputMode="decimal" value={l.rate} onChange={(e) => edit(l.id, { rate: e.target.value })} /> },
        ]}
      />
    </div>
  );
}
