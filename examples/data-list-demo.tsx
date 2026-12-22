"use client";

import { useState } from "react";
import { DataList } from "@/components/ui/data-list";

const PARTIES = [
  { id: "1", name: "Anbu Distributors", city: "Chennai", phone: "98400 11111" },
  { id: "2", name: "Kaveri Medicals", city: "Trichy", phone: "98400 22222" },
  { id: "3", name: "Nila Pharma Agencies", city: "Madurai", phone: "98400 33333" },
];

export default function DataListDemo() {
  const [selected, setSelected] = useState("2");
  return (
    <div className="w-full text-[13.5px]">
      <DataList
        items={PARTIES}
        getKey={(p) => p.id}
        selectedKey={selected}
        onSelect={(p) => setSelected(p.id)}
        emptyTitle="No suppliers yet."
        columns={[
          { id: "name", header: "Supplier", track: "minmax(0,2fr)", cell: (p) => <span className="font-medium">{p.name}</span> },
          { id: "city", header: "City", track: "minmax(0,1fr)", cell: (p) => p.city },
          { id: "phone", header: "Phone", track: "120px", cell: (p) => <span className="font-mono">{p.phone}</span> },
        ]}
        stacked={(p) => (
          <>
            <span className="font-medium">{p.name}</span>
            <span className="text-ink-3">
              {p.city} · {p.phone}
            </span>
          </>
        )}
      />
    </div>
  );
}
