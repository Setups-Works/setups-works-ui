"use client";

import { Check, Plus } from "lucide-react";
import { addDays, format, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import { radioKeys } from "@/lib/radio-keys";
import { dayLabel, timeLabel } from "@/lib/task-text";
import { cn } from "@/lib/utils";

export type AgendaItem = {
  id: string;
  kind: "event" | "task";
  title: string;
  /** yyyy-MM-dd. */
  day: string;
  /** HH:mm. Leave out for a whole-day event or a task without a time. */
  time?: string;
  /** A finished task, or an event that is over. */
  done?: boolean;
  href?: string;
};

type DayAgendaProps = {
  items: readonly AgendaItem[];
  /** yyyy-MM-dd. */
  today: string;
  /** The day being looked at. */
  day: string;
  onDayChange: (day: string) => void;
  onDoneChange: (id: string, done: boolean) => void;
  /** Adds an “Add a to-do” button to an empty day. */
  onAdd?: () => void;
  /** Right side of the heading, usually a link to the full list. */
  action?: React.ReactNode;
  loading?: boolean;
  className?: string;
};

const DAYS = 7;
const dayName = (day: string, today: string) => (day === today ? "Today" : day === format(addDays(parseISO(today), 1), "yyyy-MM-dd") ? "Tomorrow" : format(parseISO(day), "EEEE"));

/** Whole-day events, then everything with a time, then the other tasks with finished ones last. */
const place = (i: AgendaItem) => (i.time ? 1 : i.kind === "event" ? 0 : i.done ? 3 : 2);
const inOrder = (a: AgendaItem, b: AgendaItem) => place(a) - place(b) || (a.time ?? "").localeCompare(b.time ?? "");

function Tick({ item, onDoneChange }: { item: AgendaItem; onDoneChange: DayAgendaProps["onDoneChange"] }) {
  return (
    <button type="button" role="checkbox" aria-checked={!!item.done} aria-label={item.title} onClick={() => onDoneChange(item.id, !item.done)} className="group/tick -m-2 grid size-9 shrink-0 place-items-center rounded-pill">
      <span className={cn("grid size-[18px] place-items-center rounded-pill transition-colors duration-[140ms]", item.done ? "bg-ink text-paper" : "shadow-[inset_0_0_0_1.5px_var(--line-3)] group-hover/tick:bg-hover")}>{item.done && <Check aria-hidden className="size-3" strokeWidth={3} />}</span>
    </button>
  );
}

function Title({ item, className }: { item: AgendaItem; className?: string }) {
  const words = cn("min-w-0 flex-1 rounded-tab py-1 text-[14.5px] leading-snug [overflow-wrap:anywhere]", className);
  return item.href ? (
    <a href={item.href} className={cn(words, "hover:underline hover:underline-offset-2")}>
      {item.title}
    </a>
  ) : (
    <span className={words}>{item.title}</span>
  );
}

/** Seven days to choose from, and what is on the chosen one: events and tasks together, in the order they happen. Late tasks show on today. */
export function DayAgenda({ items, today, day, onDayChange, onDoneChange, onAdd, action, loading, className }: DayAgendaProps) {
  const rows = items.filter((i) => i.day === day).sort(inOrder);
  const late = day === today ? items.filter((i) => i.kind === "task" && !i.done && i.day < today).sort((a, b) => a.day.localeCompare(b.day)) : [];
  const tasks = rows.filter((i) => i.kind === "task");
  const name = dayName(day, today);
  return (
    <section aria-label="Your day" className={cn("w-full", className)}>
      <div className="flex min-h-8 items-center gap-3">
        <h2 className="font-display text-[19px] leading-none font-semibold tracking-[-0.02em]">{name}</h2>
        {tasks.length > 0 && (
          <span className="text-[13px] text-ink-3 tabular-nums">
            {tasks.filter((t) => t.done).length} of {tasks.length} done
          </span>
        )}
        {action && <div className="ml-auto">{action}</div>}
      </div>
      <div role="radiogroup" aria-label="Day" onKeyDown={radioKeys} className="mt-4 grid grid-cols-7 gap-1">
        {Array.from({ length: DAYS }, (_, i) => addDays(parseISO(today), i)).map((d) => {
          const date = format(d, "yyyy-MM-dd");
          const count = items.filter((i) => i.day === date && !i.done).length;
          const on = date === day;
          return (
            <button
              key={date}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              aria-label={`${format(d, "EEEE d MMMM")}, ${count ? `${count} planned` : "nothing planned"}`}
              onClick={() => onDayChange(date)}
              className="flex min-w-0 flex-col items-center gap-1 rounded-ctl pt-2 pb-1.5 text-ink-2 transition-colors duration-[140ms] hover:bg-hover aria-checked:bg-ink aria-checked:text-paper"
            >
              <span className="text-[11.5px]">{format(d, "EEE")}</span>
              <span className="text-[16px] leading-none font-semibold tabular-nums">{format(d, "d")}</span>
              <span className={cn("size-1 rounded-pill", count > 0 && "bg-current")} />
            </button>
          );
        })}
      </div>
      {late.length > 0 && (
        <ul aria-label="Overdue" className="mt-4 rounded-ctl bg-hover px-3 py-1">
          {late.map((t) => (
            <li key={t.id} className="flex min-h-11 items-center gap-3">
              <Tick item={t} onDoneChange={onDoneChange} />
              <Title item={t} />
              <span className="shrink-0 text-[12.5px] text-critical">Overdue · {dayLabel(t.day, today)}</span>
            </li>
          ))}
        </ul>
      )}
      {rows.length > 0 ? (
        <ul className="mt-3 divide-y divide-line">
          {rows.map((i) => (
            <li key={i.id} className="flex min-h-11 items-center gap-3 py-1.5">
              <span className="w-[62px] shrink-0 text-[12.5px] text-ink-3 tabular-nums">{i.time ? timeLabel(i.time) : i.kind === "event" ? "All day" : ""}</span>
              {i.kind === "task" ? (
                <Tick item={i} onDoneChange={onDoneChange} />
              ) : (
                <span aria-hidden className="grid w-5 shrink-0 place-items-center">
                  <span className={cn("h-5 w-[3px] rounded-pill", i.done ? "bg-line-2" : "bg-accent")} />
                </span>
              )}
              <Title item={i} className={cn(i.done && "text-ink-3", i.done && i.kind === "task" && "line-through")} />
            </li>
          ))}
        </ul>
      ) : loading ? (
        <p role="status" className="pt-5 text-[13.5px] text-ink-3">
          Loading your day…
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-3 pt-5 pb-1">
          <p className="flex-1 text-[13.5px] text-ink-3">{late.length ? "Nothing else planned today." : `Nothing planned ${name === "Today" || name === "Tomorrow" ? name.toLowerCase() : `on ${name}`}.`}</p>
          {onAdd && (
            <Button variant="outline" onClick={onAdd}>
              <Plus aria-hidden className="size-3.5" /> Add a to-do
            </Button>
          )}
        </div>
      )}
    </section>
  );
}
