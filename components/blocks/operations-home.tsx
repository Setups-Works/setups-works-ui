"use client";

import { ArrowRight, Bell } from "lucide-react";
import { shopNav } from "@/components/blocks/shop-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatCount, formatMoney } from "@/lib/format";

const FIGURES = [
  { label: "Sales today", value: formatMoney("48260.50"), hint: "126 bills", href: "/view/sales-report" },
  { label: "To collect", value: formatMoney("214300"), hint: "9 customers", href: "/view/sales-report" },
  { label: "Low stock", value: formatCount(23), hint: "4 are fast movers", href: "/view/medicine-list" },
  { label: "Profit this month", value: null, hint: "Needs purchase rates for all items.", href: "/view/purchase-entry" },
];

const WEEK = [
  ["Wed", 38200],
  ["Thu", 41750],
  ["Fri", 52100],
  ["Sat", 61400],
  ["Sun", 22800],
  ["Mon", 45900],
  ["Tue", 48260],
] as const;
const TOP = Math.max(...WEEK.map(([, v]) => v));

export default function OperationsHome() {
  return (
    <AppShell
      brand="Counter"
      nav={shopNav}
      current="/view/operations-home"
      actions={
        <>
          <Button variant="ghost" size="icon" aria-label="Notifications">
            <Bell aria-hidden className="size-4" />
          </Button>
          <Avatar name="Asha Raman" size="sm" />
        </>
      }
    >
      <header className="mb-5">
        <p className="text-[12.5px] text-ink-3">22 Dec 2026</p>
        <h1 className="mt-1 font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">Hello, Asha</h1>
      </header>

      <a href="/view/medicine-list" className="mb-6 flex items-center gap-3 rounded-tile bg-side px-4 py-3 shadow-[inset_0_0_0_1px_var(--line)] hover:bg-hover">
        <Badge tint="amber">Worth a look</Badge>
        <span className="min-w-0 flex-1 text-[13.5px]">12 packs expire before the end of January.</span>
        <ArrowRight aria-hidden className="size-4 text-ink-3" />
      </a>

      <h2 className="mb-2.5 text-[13.5px] font-medium">Today</h2>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {FIGURES.map((f) => (
          <a key={f.label} href={f.href} className="flex flex-col gap-1.5 rounded-card bg-raised p-4 shadow-[inset_0_0_0_1px_var(--line)] hover:bg-hover">
            <span className="text-[12.5px] text-ink-3">{f.label}</span>
            {f.value ? <span className="text-[24px] leading-tight font-medium tabular-nums">{f.value}</span> : <span className="text-[15px] leading-[30px] text-ink-2">Not available yet</span>}
            <span className="text-[12.5px] text-ink-3">{f.hint}</span>
          </a>
        ))}
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <Card>
          <h2 className="text-[15px] font-medium">Sales, last 7 days</h2>
          <ul className="mt-5 flex h-[180px] items-end gap-2 sm:gap-4">
            {WEEK.map(([day, value], i) => (
              <li key={day} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2" title={formatMoney(String(value))}>
                <span aria-hidden className={i === WEEK.length - 1 ? "w-full max-w-12 rounded-t-xs bg-accent" : "w-full max-w-12 rounded-t-xs bg-line-2"} style={{ height: `${(value / TOP) * 100}%` }} />
                <span className="text-[12px] text-ink-3">{day}</span>
                <span className="sr-only">{formatMoney(String(value))}</span>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h2 className="text-[15px] font-medium">Finish setting up</h2>
          <p className="mt-1 mb-3 text-[13px] text-ink-3">4 of 6 done</p>
          <Progress label="Set-up" value={4} max={6} />
          <ul className="mt-4 flex flex-col gap-1">
            {["Add your drug licence number", "Set up the label printer"].map((t) => (
              <li key={t}>
                <a href="#setup" className="-mx-2 flex h-9 items-center justify-between rounded-ctl px-2 text-[13.5px] hover:bg-hover">
                  {t} <ArrowRight aria-hidden className="size-4 text-ink-3" />
                </a>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </AppShell>
  );
}
