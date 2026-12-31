"use client";

import { cn } from "@/lib/utils";

/** Suggested next messages under the newest answer. One press sends it. */
export function FollowUps({ items, onPick, disabled, className }: { items: readonly string[]; onPick: (text: string) => void; disabled?: boolean; className?: string }) {
  if (!items.length) return null;
  return (
    <div role="group" aria-label="Suggested replies" className={cn("flex flex-wrap gap-2", className)}>
      {items.map((t) => (
        <button key={t} type="button" disabled={disabled} onClick={() => onPick(t)} className="rounded-pill bg-raised px-3.5 py-1.5 text-left text-[13.5px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover hover:text-ink disabled:opacity-50 pointer-coarse:py-2.5">
          {t}
        </button>
      ))}
    </div>
  );
}
