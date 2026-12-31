import type { Tint } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type ActivityRing = { label: string; /** 0 to 100, toward the goal. */ value: number; tint: Tint };

/** Rings inside each other, one for each goal, the first on the outside. Always show the figures beside them too. */
export function ActivityRings({ rings, size = 184, stroke = 15, gap = 6, className }: { rings: readonly ActivityRing[]; size?: number; stroke?: number; gap?: number; className?: string }) {
  const said = rings.map((r) => `${r.label} ${Math.round(r.value)}%`).join(", ");
  return (
    <svg role="img" aria-label={said} viewBox={`0 0 ${size} ${size}`} width={size} height={size} className={cn("shrink-0 -rotate-90", className)}>
      {rings.map((ring, i) => {
        const r = (size - stroke) / 2 - i * (stroke + gap);
        const c = 2 * Math.PI * r;
        const pct = Math.max(0, Math.min(100, ring.value));
        const circle = { cx: size / 2, cy: size / 2, r, fill: "none", strokeWidth: stroke };
        return (
          <g key={ring.label} className={`at-${ring.tint}`}>
            <circle {...circle} stroke="var(--line)" />
            {pct > 0 && <circle {...circle} stroke="var(--abf)" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * pct) / 100} className="transition-[stroke-dashoffset] duration-500 ease-sw-out" />}
          </g>
        );
      })}
    </svg>
  );
}
