"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { DataTable, type SortState } from "@/components/ui/data-table";
import { formatMoney } from "@/lib/format";

type Bill = { no: string; customer: string; paid: boolean; amount: number };

const BILLS: Bill[] = [
  { no: "S-1042", customer: "Asha Raman", paid: true, amount: 1240.5 },
  { no: "S-1041", customer: "Kaveri Clinic", paid: false, amount: 18420 },
  { no: "S-1040", customer: "Walk-in", paid: true, amount: 86 },
  { no: "S-1039", customer: "Ravi Kumar", paid: true, amount: 642.75 },
];

export default function DataTableDemo() {
  const [sort, setSort] = useState<SortState>({ key: "no", direction: "desc" });
  const key = sort.key as "no" | "amount";
  const rows = [...BILLS].sort((a, b) => (a[key] > b[key] ? 1 : -1) * (sort.direction === "asc" ? 1 : -1));
  return (
    <div className="w-full">
      <DataTable
        label="Recent bills"
        rows={rows}
        getKey={(b) => b.no}
        sort={sort}
        onSortChange={setSort}
        emptyTitle="No bills yet."
        columns={[
          { key: "no", header: "Bill", sortable: true, cell: (b) => <span className="font-mono">{b.no}</span> },
          { key: "customer", header: "Customer", cell: (b) => b.customer },
          { key: "paid", header: "Status", cell: (b) => <Badge tint={b.paid ? "green" : "amber"}>{b.paid ? "Paid" : "Due"}</Badge> },
          { key: "amount", header: "Amount", numeric: true, sortable: true, cell: (b) => formatMoney(String(b.amount)) },
        ]}
      />
    </div>
  );
}
