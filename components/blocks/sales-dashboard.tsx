"use client";

import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { addDays, format, parseISO } from "date-fns";
import { useState } from "react";
import { shopNav } from "@/components/blocks/shop-nav";
import { Announcement } from "@/components/ui/announcement";
import { AppShell } from "@/components/ui/app-shell";
import { Card } from "@/components/ui/card";
import { Segmented } from "@/components/ui/choice";
import { DataTable } from "@/components/ui/data-table";
import { DayChart } from "@/components/ui/day-chart";
import { PageHeader } from "@/components/ui/page-header";
import { Progress } from "@/components/ui/progress";
import { formatCount, formatMoney } from "@/lib/format";

const TODAY = "2026-12-22";
const PAID = ["UPI", "Cash", "Card"] as const;

// Sixty days of made-up bills: busy Saturdays, quiet Sundays. Replace this with your own figures.
const HISTORY = Array.from({ length: 60 }, (_, i) => {
  const date = addDays(parseISO(TODAY), i - 59);
  const base = [58, 104, 98, 110, 116, 128, 152][date.getDay()]! + ((i * 7) % 13) + Math.round(i * 0.4);
  return { label: format(date, "d MMM"), paid: [Math.round(base * 0.58), Math.round(base * 0.29), Math.round(base * 0.13)] };
});
const AVERAGE_BILL = 383; // rupees

const TOP = [
  { name: "Paracetamol 650 mg", sold: 1284, share: 100, amount: "40446.00" },
  { name: "ORS sachet", sold: 960, share: 75, amount: "20160.00" },
  { name: "Cetirizine 10 mg", sold: 742, share: 58, amount: "13801.20" },
  { name: "Metformin 500 mg", sold: 615, share: 48, amount: "25707.00" },
  { name: "Pantoprazole 40 mg", sold: 402, share: 31, amount: "51456.00" },
];

const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);

function Figure({ label, value, now, before }: { label: string; value: string; now: number; before: number }) {
  const change = before ? Math.round(((now - before) / before) * 100) : 0;
  const Arrow = change < 0 ? ArrowDownRight : ArrowUpRight;
  return (
    <Card>
      <p className="text-[13px] text-ink-3">{label}</p>
      <p className="mt-1 text-[28px] leading-tight font-semibold tracking-[-0.022em] tabular-nums">{value}</p>
      <p className="mt-1 flex items-center gap-1 text-[12.5px] text-ink-2">
        {change === 0 ? (
          "Same as the days before"
        ) : (
          <>
            <Arrow aria-hidden className="size-3.5" /> {Math.abs(change)}% {change > 0 ? "more" : "less"} than the days before
          </>
        )}
      </p>
    </Card>
  );
}

export default function SalesDashboard() {
  const [span, setSpan] = useState("14");
  const n = Number(span);
  const days = HISTORY.slice(-n);
  const bills = sum(days.flatMap((d) => d.paid));
  const before = sum(HISTORY.slice(-2 * n, -n).flatMap((d) => d.paid));
  const upi = sum(days.map((d) => d.paid[0]!));
  const upiBefore = sum(HISTORY.slice(-2 * n, -n).map((d) => d.paid[0]!));

  return (
    <AppShell brand="Counter" nav={shopNav} current="/view/sales-dashboard">
      <Announcement id="year-end" className="mb-5">
        Stock count is on 31 December. The counter closes at 6 pm.
      </Announcement>
      <PageHeader
        title="Sales"
        description="How the counter is doing."
        actions={
          <Segmented
            aria-label="Period"
            value={span}
            onValueChange={setSpan}
            options={[
              { value: "7", label: "7 days" },
              { value: "14", label: "14 days" },
              { value: "30", label: "30 days" },
            ]}
          />
        }
      />
      <div className="grid gap-[18px] sm:grid-cols-3">
        <Figure label="Bills" value={formatCount(bills)} now={bills} before={before} />
        <Figure label="Sales" value={formatMoney(String(bills * AVERAGE_BILL))} now={bills} before={before} />
        <Figure label="Paid by UPI" value={formatCount(upi)} now={upi} before={upiBefore} />
      </div>
      <Card className="mt-[18px]">
        <h2 className="mb-4 text-[15px] font-semibold">Bills a day</h2>
        <DayChart label="Bills a day by how they were paid" height={200} days={days.map((d) => d.label)} series={PAID.map((name, k) => ({ name, values: days.map((d) => d.paid[k]!) }))} />
      </Card>
      <h2 className="mt-8 mb-3 text-[15px] font-semibold">Best sellers this month</h2>
      <DataTable
        label="Best sellers this month"
        emptyTitle="Nothing sold yet."
        rows={TOP}
        getKey={(t) => t.name}
        columns={[
          { key: "name", header: "Item", cell: (t) => <span className="font-medium">{t.name}</span> },
          { key: "share", header: "Next to the first", cell: (t) => <Progress value={t.share} label={`${t.name} next to the best seller`} className="w-28" /> },
          { key: "sold", header: "Packs", numeric: true, cell: (t) => formatCount(t.sold) },
          { key: "amount", header: "Sales", numeric: true, cell: (t) => formatMoney(t.amount) },
        ]}
      />
    </AppShell>
  );
}
