"use client";

import { CalendarDays, Clock, Flag, Repeat as RepeatIcon, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, MenuContent, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "@/components/ui/menu";
import { MonthCalendar } from "@/components/ui/month-calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { dayLabel, parseTask, timeLabel, type ParsedTask, type Priority } from "@/lib/task-text";
import { cn } from "@/lib/utils";

type QuickAddProps = {
  /** Today, yyyy-MM-dd. */
  today: string;
  onAdd: (task: ParsedTask) => void;
  /** Filled in when the text names no day, for example today on a Today page. */
  defaultDue?: string;
  placeholder?: string;
  className?: string;
  ref?: React.Ref<HTMLInputElement>;
};

const PRIORITY = { 1: "Urgent", 2: "High", 3: "Medium", 4: "Low" } as const;
const REPEAT = { daily: "Every day", weekdays: "Weekdays", weekly: "Every week", monthly: "Every month", yearly: "Every year" } as const;
const chip = "inline-flex h-7 items-center gap-1.5 rounded-pill px-2.5 text-[12.5px] shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover pointer-coarse:h-9 [&_svg]:size-3.5";

/**
 * One line that understands “Call the bank tomorrow at 4pm p2”. What it reads shows as chips, which can be changed by hand.
 * A choice made by hand wins over the text.
 */
export function QuickAdd({ today, onAdd, defaultDue, placeholder = "Try: Call the bank tomorrow at 4pm p2", className, ref }: QuickAddProps) {
  const [text, setText] = useState("");
  const [picked, setPicked] = useState<{ due?: string | null; priority?: Priority | null }>({});
  const [calendar, setCalendar] = useState(false);
  const parsed = parseTask(text, today);
  const due = picked.due !== undefined ? (picked.due ?? undefined) : (parsed.due ?? defaultDue);
  const priority = picked.priority !== undefined ? (picked.priority ?? undefined) : parsed.priority;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!parsed.title) return;
        onAdd({ ...parsed, due, priority, time: due ? parsed.time : undefined });
        setText("");
        setPicked({});
      }}
      className={cn("w-full rounded-card bg-raised p-2 shadow-[inset_0_0_0_1px_var(--line-2)] focus-within:shadow-[inset_0_0_0_1px_var(--line-3)]", className)}
    >
      <input ref={ref} value={text} onChange={(e) => setText(e.target.value)} placeholder={placeholder} aria-label="New task" maxLength={300} className="h-9 w-full bg-transparent px-2 text-[14.5px] outline-none placeholder:text-ink-4" />
      <div className="mt-1 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center">
          <Popover open={calendar} onOpenChange={setCalendar}>
            <PopoverTrigger asChild>
              <button type="button" className={cn(chip, due ? "text-ink" : "text-ink-3")}>
                <CalendarDays aria-hidden /> {due ? dayLabel(due, today) : "Date"}
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" className="p-3">
              <MonthCalendar
                value={due ?? today}
                today={today}
                onChange={(d) => {
                  setPicked((p) => ({ ...p, due: d }));
                  setCalendar(false);
                }}
              />
            </PopoverContent>
          </Popover>
          {due && (
            <button type="button" aria-label="Clear date" onClick={() => setPicked((p) => ({ ...p, due: null }))} className="grid size-7 place-items-center rounded-pill text-ink-3 hover:bg-hover hover:text-ink pointer-coarse:size-9">
              <X aria-hidden className="size-3.5" />
            </button>
          )}
        </span>
        {due && parsed.time && (
          <span className={cn(chip, "hover:bg-transparent")}>
            <Clock aria-hidden /> {timeLabel(parsed.time)}
          </span>
        )}
        <Menu>
          <MenuTrigger asChild>
            <button type="button" className={cn(chip, priority ? "text-ink" : "text-ink-3")}>
              <Flag aria-hidden /> {priority ? PRIORITY[priority] : "Priority"}
            </button>
          </MenuTrigger>
          <MenuContent align="start">
            <MenuRadioGroup value={String(priority ?? 0)} onValueChange={(v) => setPicked((p) => ({ ...p, priority: v === "0" ? null : (Number(v) as Priority) }))}>
              <MenuRadioItem value="0">None</MenuRadioItem>
              {([1, 2, 3, 4] as const).map((p) => (
                <MenuRadioItem key={p} value={String(p)}>
                  {PRIORITY[p]} <span className="text-ink-3">p{p}</span>
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
        {parsed.repeat && (
          <span className={cn(chip, "hover:bg-transparent")}>
            <RepeatIcon aria-hidden /> {REPEAT[parsed.repeat]}
          </span>
        )}
        <Button type="submit" size="sm" disabled={!parsed.title} className="ml-auto pointer-coarse:h-9">
          Add task
        </Button>
      </div>
    </form>
  );
}
