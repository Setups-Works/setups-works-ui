"use client";

import { Check, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type TaskRowProps = {
  title: string;
  done: boolean;
  onDoneChange: (done: boolean) => void;
  /** Short text on the right, such as a due date. */
  meta?: React.ReactNode;
  /** Shows `meta` in the critical colour. Say "overdue" or the date in `meta` too, so colour is not the only signal. */
  overdue?: boolean;
  onDelete?: () => void;
  className?: string;
};

/** One task in a list: a round check, the title, when it is due. Use inside a <ul>. */
export function TaskRow({ title, done, onDoneChange, meta, overdue, onDelete, className }: TaskRowProps) {
  return (
    <li className={cn("group flex min-h-10 items-center gap-3 rounded-ctl px-2 hover:bg-hover", className)}>
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        aria-label={title}
        onClick={() => onDoneChange(!done)}
        className={cn("relative grid size-[18px] shrink-0 place-items-center rounded-pill shadow-[inset_0_0_0_1.5px_var(--line-3)] transition-colors duration-[140ms] after:absolute after:-inset-2.5", done && "bg-ink text-paper shadow-none")}
      >
        {done && <Check aria-hidden className="size-3" strokeWidth={3} />}
      </button>
      <span className={cn("min-w-0 flex-1 truncate text-[14px]", done ? "text-ink-3 line-through" : "text-ink")}>{title}</span>
      {meta && <span className={cn("shrink-0 text-[12.5px] text-ink-3", overdue && !done && "text-critical")}>{meta}</span>}
      {onDelete && (
        <button type="button" aria-label={`Delete ${title}`} onClick={onDelete} className="grid size-7 shrink-0 place-items-center rounded-tab text-ink-3 opacity-0 group-hover:opacity-100 hover:bg-hover hover:text-ink focus-visible:opacity-100 pointer-coarse:opacity-100">
          <Trash2 aria-hidden className="size-3.5" />
        </button>
      )}
    </li>
  );
}
