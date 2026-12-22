import { addDays, format, parseISO } from "date-fns";
import { cn } from "@/lib/utils";

/** Days in a row that are marked, counted back from today, or from yesterday when today has nothing yet. */
export function streakOf(marked: readonly string[], today: string): number {
  const days = new Set(marked);
  let at = parseISO(today);
  if (!days.has(today)) at = addDays(at, -1);
  let n = 0;
  while (days.has(format(at, "yyyy-MM-dd"))) {
    n += 1;
    at = addDays(at, -1);
  }
  return n;
}

/** The last seven days, ending today. A filled dot means that day is done. */
export function WeekStrip({ marked, today, markedLabel = "done", onSelect, className }: { marked: readonly string[]; today: string; /** What a dot means, said by screen readers. */ markedLabel?: string; onSelect?: (day: string) => void; className?: string }) {
  const end = parseISO(today);
  return (
    <ol className={cn("grid grid-cols-7 gap-1 text-center", className)}>
      {Array.from({ length: 7 }, (_, i) => addDays(end, i - 6)).map((d) => {
        const day = format(d, "yyyy-MM-dd");
        const on = marked.includes(day);
        const Cell = onSelect ? "button" : "div";
        return (
          <li key={day} aria-current={day === today ? "date" : undefined}>
            <Cell {...(onSelect && { type: "button" as const, onClick: () => onSelect(day) })} className={cn("w-full rounded-ctl py-2", day === today && "bg-hover", onSelect && "hover:bg-hover")}>
              <span className="block text-[11px] text-ink-3">{format(d, "EEE")}</span>
              <span className={cn("block text-[14px] tabular-nums", day === today && "font-semibold")}>{format(d, "d")}</span>
              <span aria-hidden className={cn("mx-auto mt-1 block size-1.5 rounded-pill", on ? "bg-accent" : "shadow-[inset_0_0_0_1px_var(--line-3)]")} />
              <span className="sr-only">{on ? markedLabel : `not ${markedLabel}`}</span>
            </Cell>
          </li>
        );
      })}
    </ol>
  );
}
