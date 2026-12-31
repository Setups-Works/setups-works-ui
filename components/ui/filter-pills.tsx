"use client";

import { cn } from "@/lib/utils";

export type FilterPill<K extends string = string> = { value: K; label: string; count?: number };

/** One filter as a row of pills. It stays on one line and scrolls sideways on a phone. */
export function FilterPills<K extends string>({ label, options, value, onValueChange, children, className }: { /** Names the group for screen readers. */ label: string; options: readonly FilterPill<K>[]; value: K; onValueChange: (value: K) => void; /** Anything after the pills, such as a “New folder” button. */ children?: React.ReactNode; className?: string }) {
  return (
    // the padding leaves room for the focus ring, which the scroller would cut off
    <div className={cn("-mx-1 flex items-center gap-1 overflow-x-auto p-1 [scrollbar-width:none]", className)}>
      <div role="group" aria-label={label} className="flex shrink-0 gap-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            aria-pressed={o.value === value}
            onClick={() => onValueChange(o.value)}
            className="h-8 shrink-0 rounded-pill px-3 text-[13px] whitespace-nowrap text-ink-2 transition-colors duration-[140ms] hover:bg-hover hover:text-ink aria-pressed:bg-ink aria-pressed:text-paper pointer-coarse:h-10"
          >
            {o.label}
            {o.count !== undefined && <span className="ml-1.5 tabular-nums opacity-70">{o.count}</span>}
          </button>
        ))}
      </div>
      {children}
    </div>
  );
}
