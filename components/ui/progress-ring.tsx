import { cn } from "@/lib/utils";

/** A thin ring that fills with progress, 0 to 100. Put the figure inside as children. */
export function ProgressRing({ value, label, size = 112, stroke = 8, className, children }: { value: number; label: string; size?: number; stroke?: number; className?: string; children?: React.ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, value));
  const circle = { cx: size / 2, cy: size / 2, r, fill: "none", strokeWidth: stroke };
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} className={cn("relative grid shrink-0 place-items-center", className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden>
        <circle {...circle} stroke="var(--line)" />
        {pct > 0 && <circle {...circle} stroke="var(--accent-color)" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * pct) / 100} className="transition-[stroke-dashoffset] duration-500 ease-sw-out" />}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  );
}
