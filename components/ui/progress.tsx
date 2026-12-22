import { cn } from "@/lib/utils";

/** Thin progress bar with an accessible value. */
export function Progress({ value, max = 100, label, className }: { value: number; max?: number; label: string; className?: string }) {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className={cn("h-1.5 overflow-hidden rounded-pill bg-sunken", className)}>
      <div className="h-full rounded-pill bg-accent transition-[width] duration-200 ease-sw-out" style={{ width: `${pct}%` }} />
    </div>
  );
}
