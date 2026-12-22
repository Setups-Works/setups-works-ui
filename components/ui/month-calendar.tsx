"use client";

import { addDays, addMonths, eachDayOfInterval, endOfMonth, endOfWeek, format, isSameMonth, parseISO, startOfMonth, startOfWeek } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type MonthCalendarProps = {
  /** The chosen day, yyyy-MM-dd. */
  value: string;
  onChange: (day: string) => void;
  /** Today, yyyy-MM-dd. Pass it in, so the server and the browser agree. */
  today: string;
  /** How many things each day holds, keyed by yyyy-MM-dd. A day with any gets a dot. */
  counts?: Record<string, number>;
  /** What the dots count, one and many: ["entry", "entries"]. */
  noun?: [one: string, many: string];
  /** Later days can’t be picked. */
  max?: string;
  className?: string;
};

const iso = (d: Date) => format(d, "yyyy-MM-dd");
const MOVES: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };

/** A month that stays on the page, with a dot on each day that has something in it. Arrow keys move by day and week. */
export function MonthCalendar({ value, onChange, today, counts = {}, noun = ["item", "items"], max, className }: MonthCalendarProps) {
  const [month, setMonth] = useState(() => startOfMonth(parseISO(value)));
  const [focused, setFocused] = useState(value);
  const grid = useRef<HTMLDivElement>(null);
  const days = eachDayOfInterval({ start: startOfWeek(month, { weekStartsOn: 1 }), end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }) });
  // one day is always reachable with Tab, whichever month is showing
  const tabStop = days.some((d) => iso(d) === focused) ? focused : iso(month);

  const move = (from: string, by: number) => {
    const next = iso(addDays(parseISO(from), by));
    if (max && next > max) return;
    setFocused(next);
    setMonth(startOfMonth(parseISO(next)));
    requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>(`[data-day="${next}"]`)?.focus());
  };

  return (
    <div className={cn("w-full max-w-[320px]", className)}>
      <div className="mb-2 flex items-center justify-between">
        <p aria-live="polite" className="pl-2 text-[14px] font-semibold">
          {format(month, "MMMM yyyy")}
        </p>
        <div className="flex">
          <Button variant="ghost" size="icon" aria-label="Previous month" onClick={() => setMonth(addMonths(month, -1))}>
            <ChevronLeft aria-hidden className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Next month" onClick={() => setMonth(addMonths(month, 1))}>
            <ChevronRight aria-hidden className="size-4" />
          </Button>
        </div>
      </div>
      <div ref={grid} role="group" aria-label={format(month, "MMMM yyyy")} className="grid grid-cols-7 gap-0.5 text-center">
        {days.slice(0, 7).map((d) => (
          <span key={iso(d)} aria-hidden className="py-1 text-[11px] text-ink-3">
            {format(d, "EEEEEE")}
          </span>
        ))}
        {days.map((d) => {
          const day = iso(d);
          const n = counts[day] ?? 0;
          const on = day === value;
          return (
            <button
              key={day}
              type="button"
              data-day={day}
              disabled={!!max && day > max}
              tabIndex={day === tabStop ? 0 : -1}
              aria-pressed={on}
              aria-current={day === today ? "date" : undefined}
              aria-label={`${format(d, "EEEE, d MMMM yyyy")}${n ? `, ${n} ${noun[n === 1 ? 0 : 1]}` : ""}`}
              onKeyDown={(e) => {
                const by = MOVES[e.key];
                if (!by) return;
                e.preventDefault();
                move(day, by);
              }}
              onClick={() => {
                setFocused(day);
                onChange(day);
              }}
              className={cn(
                "relative h-9 rounded-ctl text-[13px] tabular-nums hover:bg-hover disabled:opacity-35 disabled:hover:bg-transparent",
                !isSameMonth(d, month) && "text-ink-4",
                day === today && "font-semibold text-coral",
                on && "bg-ink text-paper hover:bg-ink",
              )}
            >
              {format(d, "d")}
              {n > 0 && <span aria-hidden className={cn("absolute inset-x-0 bottom-1 mx-auto size-1 rounded-pill", on ? "bg-paper" : "bg-accent")} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
