"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { shopNav } from "@/components/blocks/shop-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import { FilterBar } from "@/components/ui/filter-bar";
import { ReportPage } from "@/components/ui/report-page";
import { Select } from "@/components/ui/select";
import { formatCount, formatDate, formatMoney } from "@/lib/format";

type Bill = { no: string; date: string; customer: string; paidBy: "cash" | "upi" | "card" | "due"; rupees: number };

const BILLS: Bill[] = [
  { no: "S-1042", date: "2026-12-22", customer: "Asha Raman", paidBy: "upi", rupees: 1240 },
  { no: "S-1041", date: "2026-12-22", customer: "Kaveri Clinic", paidBy: "due", rupees: 18420 },
  { no: "S-1040", date: "2026-12-22", customer: "Walk-in", paidBy: "cash", rupees: 86 },
  { no: "S-1039", date: "2026-12-21", customer: "Ravi Kumar", paidBy: "card", rupees: 642 },
  { no: "S-1038", date: "2026-12-21", customer: "Walk-in", paidBy: "upi", rupees: 312 },
  { no: "S-1037", date: "2026-12-20", customer: "Marina Nursing Home", paidBy: "due", rupees: 9650 },
  { no: "S-1036", date: "2026-12-20", customer: "Divya N", paidBy: "upi", rupees: 455 },
];
const PAID = { cash: "Cash", upi: "UPI", card: "Card", due: "Due" } as const;

function exportCsv(rows: Bill[]) {
  const csv = ["Bill,Date,Customer,Paid by,Amount", ...rows.map((b) => [b.no, b.date, b.customer, PAID[b.paidBy], b.rupees].join(","))].join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "sales-register.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export default function SalesReport() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [paidBy, setPaidBy] = useState("");
  const rows = BILLS.filter((b) => (!from || b.date >= from) && (!to || b.date <= to) && (!paidBy || b.paidBy === paidBy));
  const total = rows.reduce((sum, b) => sum + b.rupees, 0);
  const due = rows.filter((b) => b.paidBy === "due").reduce((sum, b) => sum + b.rupees, 0);

  return (
    <AppShell brand="Counter" nav={shopNav} current="/view/sales-report">
      <ReportPage
        eyebrow="Reports"
        title="Sales register"
        actions={
          <Button variant="outline" onClick={() => exportCsv(rows)} disabled={rows.length === 0}>
            <Download aria-hidden className="size-4" /> Export CSV
          </Button>
        }
        filters={
          <FilterBar
            canClear={Boolean(from || to || paidBy)}
            onClear={() => {
              setFrom("");
              setTo("");
              setPaidBy("");
            }}
          >
            <Field label="From">
              <DatePicker value={from} onChange={setFrom} max={to || undefined} />
            </Field>
            <Field label="To">
              <DatePicker value={to} onChange={setTo} min={from || undefined} />
            </Field>
            <Field label="Paid by">
              <Select value={paidBy} onValueChange={setPaidBy} placeholder="Any" options={Object.entries(PAID).map(([value, label]) => ({ value, label }))} />
            </Field>
          </FilterBar>
        }
        figures={[
          { label: "Bills", value: formatCount(rows.length) },
          { label: "Total", value: formatMoney(String(total)) },
          { label: "Collected", value: formatMoney(String(total - due)) },
          { label: "Due", value: formatMoney(String(due)) },
        ]}
      >
        <DataTable
          label="Bills"
          rows={rows}
          getKey={(b) => b.no}
          emptyTitle="No bills in this period."
          columns={[
            { key: "no", header: "Bill", cell: (b) => <span className="font-mono">{b.no}</span> },
            { key: "date", header: "Date", cell: (b) => <span className="whitespace-nowrap">{formatDate(b.date)}</span> },
            { key: "customer", header: "Customer", cell: (b) => b.customer },
            { key: "paid", header: "Paid by", cell: (b) => (b.paidBy === "due" ? <Badge tint="amber">Due</Badge> : PAID[b.paidBy]) },
            { key: "amount", header: "Amount", numeric: true, cell: (b) => formatMoney(String(b.rupees)) },
          ]}
        />
      </ReportPage>
    </AppShell>
  );
}
