"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { radioKeys } from "@/lib/radio-keys";
import { cn } from "@/lib/utils";

export type Target = { id: string; title: string; /** What tells it apart from the others: “Due tomorrow”. */ hint?: string };

type TargetPickerProps = {
  /** Null while they are being looked up. */
  targets: readonly Target[] | null;
  picked: readonly string[];
  onPickedChange: (ids: string[]) => void;
  /** Several at once, with “Select all”. */
  multiple?: boolean;
  error?: string;
  className?: string;
};

/** Asks which of the person’s own items a change is meant for, before anything happens to them. */
export function TargetPicker({ targets, picked, onPickedChange, multiple, error, className }: TargetPickerProps) {
  const line = "text-[13px] text-ink-3";
  if (error) return <p role="alert" className={cn(line, "text-critical", className)}>{error}</p>;
  if (!targets) return <p role="status" className={cn(line, className)}>Looking for it…</p>;
  if (!targets.length) return <p className={cn(line, className)}>Nothing matches. Say which one you mean and ask again.</p>;
  const all = targets.every((t) => picked.includes(t.id));
  const question = multiple ? `${picked.length} of ${targets.length} selected` : targets.length === 1 ? "This one:" : "Which one?";
  return (
    <div className={cn("w-full", className)}>
      <div className="mb-1.5 flex min-h-7 items-center justify-between gap-2">
        <p aria-live="polite" className="text-[12.5px] text-ink-3">
          {question}
        </p>
        {multiple && targets.length > 1 && (
          <Button variant="ghost" size="sm" onClick={() => onPickedChange(all ? [] : targets.map((t) => t.id))}>
            {all ? "Select none" : "Select all"}
          </Button>
        )}
      </div>
      <div role={multiple ? "group" : "radiogroup"} aria-label={multiple ? "Items" : "Which one?"} onKeyDown={multiple ? undefined : radioKeys} className="flex max-h-80 flex-col gap-1 overflow-y-auto">
        {targets.map((t, i) => {
          const on = picked.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              role={multiple ? "checkbox" : "radio"}
              aria-checked={on}
              tabIndex={multiple || on || (!picked.length && i === 0) ? 0 : -1}
              onClick={() => onPickedChange(!multiple ? [t.id] : on ? picked.filter((p) => p !== t.id) : [...picked, t.id])}
              className={cn("flex items-start gap-2.5 rounded-ctl p-2.5 text-left shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover", on && "bg-hover shadow-[inset_0_0_0_1.5px_var(--ink)]")}
            >
              <span aria-hidden className={cn("mt-0.5 grid size-4 shrink-0 place-items-center shadow-[inset_0_0_0_1.5px_var(--line-3)]", multiple ? "rounded-xs" : "rounded-pill", on && "bg-ink text-paper shadow-none")}>
                {on && <Check className="size-3" strokeWidth={3} />}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13.5px] font-medium">{t.title}</span>
                {t.hint && <span className="block truncate text-[12.5px] text-ink-3">{t.hint}</span>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
