"use client";

import { useState } from "react";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/utils";

type DayChartProps = {
  /** What is counted. It names the chart for screen readers. */
  label: string;
  /** One label per day, oldest first, such as “14 Dec”. */
  days: readonly string[];
  /** Up to three series. Each has one value per day. They stack. */
  series: readonly { name: string; values: readonly number[] }[];
  /** Shorten or add a unit. The default groups digits the Indian way. */
  format?: (n: number) => string;
  /** Height of the plot in pixels. */
  height?: number;
  className?: string;
};

const FILL = ["bg-chart-1", "bg-chart-2", "bg-chart-3"];

/** The next round number up: 1, 2 or 5 times a power of ten, and even, so the middle line is whole. */
function roundUp(n: number) {
  if (n <= 2) return 2;
  const p = 10 ** Math.floor(Math.log10(n));
  const top = [1, 2, 4, 6, 8, 10].find((m) => m * p >= n)! * p;
  return top;
}

/** Counts by day as bars. Point at a day, or use ← and →, to read it. The same numbers sit in a table below. */
export function DayChart({ label, days, series, format = formatCount, height = 160, className }: DayChartProps) {
  const [at, setAt] = useState<number | null>(null);
  const shown = series.slice(0, FILL.length);
  const totals = days.map((_, i) => shown.reduce((sum, s) => sum + (s.values[i] ?? 0), 0));
  const total = totals.reduce((a, b) => a + b, 0);
  const peak = Math.max(0, ...totals);
  const max = roundUp(peak);
  const middle = Math.floor((days.length - 1) / 2);
  const x = at === null ? 0 : ((at + 0.5) / days.length) * 100;

  return (
    <div className={cn("w-full min-w-0", className)}>
      {shown.length > 1 && (
        <ul className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-[12.5px] text-ink-2">
          {shown.map((s, k) => (
            <li key={s.name} className="flex items-center gap-1.5">
              <span aria-hidden className={cn("size-2.5 rounded-xs", FILL[k])} /> {s.name}
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <div aria-hidden style={{ height }} className="flex min-w-7 shrink-0 flex-col items-end justify-between text-[11px] leading-none text-ink-3 tabular-nums">
          <span>{format(max)}</span>
          <span>{format(max / 2)}</span>
          <span>{format(0)}</span>
        </div>
        <div
          role="group"
          tabIndex={0}
          aria-label={`${label}. ${format(total)} in total, highest ${format(peak)} in a day. Use the left and right arrow keys to read each day.`}
          style={{ height }}
          className="relative min-w-0 flex-1 rounded-xs"
          onMouseLeave={() => setAt(null)}
          onBlur={() => setAt(null)}
          onKeyDown={(e) => {
            if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
            e.preventDefault();
            const step = e.key === "ArrowLeft" ? -1 : 1;
            setAt((i) => (i === null ? (step === 1 ? 0 : days.length - 1) : Math.min(days.length - 1, Math.max(0, i + step))));
          }}
        >
          <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />
          <span aria-hidden className="absolute inset-x-0 top-1/2 h-px bg-line" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-line-2" />
          {total === 0 && <span className="absolute inset-0 grid place-items-center text-[13px] text-ink-3">Nothing in this period yet.</span>}
          <div aria-hidden className="relative flex h-full items-end">
            {totals.map((t, i) => (
              <div key={i} onMouseEnter={() => setAt(i)} onClick={() => setAt(i)} className={cn("flex h-full min-w-0 flex-1 items-end justify-center px-px", at === i && "bg-hover")}>
                <div className="flex w-full max-w-5 flex-col-reverse gap-[2px] overflow-hidden rounded-t-xs" style={{ height: `${(t / max) * 100}%` }}>
                  {shown.map((s, k) => {
                    const v = s.values[i] ?? 0;
                    return v > 0 && <span key={s.name} className={cn("block min-h-[2px] w-full", FILL[k])} style={{ flexGrow: v, flexBasis: 0 }} />;
                  })}
                </div>
              </div>
            ))}
          </div>
          {at !== null && (
            <div role="status" className="pointer-events-none absolute -top-1.5 z-10 rounded-ctl bg-raised px-3 py-2 text-[12px] whitespace-nowrap shadow-pop" style={{ left: `${x}%`, transform: `translate(-${x}%, -100%)` }}>
              <p className="text-ink-3">{days[at]}</p>
              <p className="font-semibold tabular-nums">{format(totals[at]!)}</p>
              {shown.length > 1 &&
                shown.map((s, k) => (
                  <p key={s.name} className="flex items-center gap-1.5 text-ink-2 tabular-nums">
                    <span aria-hidden className={cn("size-2 rounded-xs", FILL[k])} /> {s.name} {format(s.values[at] ?? 0)}
                  </p>
                ))}
            </div>
          )}
        </div>
      </div>
      <div aria-hidden className="mt-1.5 flex justify-between pl-9 text-[11.5px] text-ink-3">
        <span>{days[0]}</span>
        {days.length > 2 && <span>{days[middle]}</span>}
        {days.length > 1 && <span>{days.at(-1)}</span>}
      </div>
      <details className="mt-3 text-[12.5px] text-ink-3">
        <summary className="w-fit cursor-pointer rounded-xs hover:text-ink">Show the numbers</summary>
        <div className="relative mt-2 max-h-48 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <caption className="sr-only">{label}</caption>
            <thead>
              <tr>
                <th scope="col" className="py-1 font-medium">
                  Day
                </th>
                {shown.map((s) => (
                  <th key={s.name} scope="col" className="py-1 text-right font-medium">
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink-2">
              {days.map((d, i) => (
                <tr key={i} className="border-t border-line">
                  <td className="py-1">{d}</td>
                  {shown.map((s) => (
                    <td key={s.name} className="py-1 text-right">
                      {format(s.values[i] ?? 0)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
