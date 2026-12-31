import type { Tint } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  label: string;
  /** Ready to read, with its unit: “7,412” or “6 h 50 min”. Null when nothing was recorded. */
  value: string | null;
  /** How it compares, in words: “12% more than usual”. */
  note?: string;
  icon?: React.ReactNode;
  tint?: Tint;
  /** Recent days, oldest first. Null is a day with nothing recorded. */
  points?: readonly (number | null)[];
  /** Which point the value belongs to. Default is the last. */
  at?: number;
  /** Makes the whole card a link to the figure’s own page. */
  href?: string;
  className?: string;
};

/** One figure: what it is, how it compares, and the last few days as small bars. */
export function MetricCard({ label, value, note, icon, tint = "slate", points, at = (points?.length ?? 0) - 1, href, className }: MetricCardProps) {
  const top = Math.max(1, ...(points ?? []).map((p) => p ?? 0));
  const Box = href ? "a" : "div";
  return (
    <Box {...(href && { href })} className={cn(`at-${tint} flex min-w-0 flex-col rounded-card bg-raised p-4 shadow-[inset_0_0_0_1px_var(--line)]`, href && "transition-colors duration-[140ms] hover:bg-hover", className)}>
      <span className="flex items-center gap-2 text-[13px] text-ink-3">
        {icon && (
          <span aria-hidden className="shrink-0 text-(--abf) [&_svg]:size-4">
            {icon}
          </span>
        )}
        <span className="truncate">{label}</span>
      </span>
      <strong className="mt-1.5 text-[clamp(19px,2.2vw,24px)] leading-tight font-semibold tracking-[-0.02em] tabular-nums">{value ?? "No data"}</strong>
      {note && <span className="text-[12.5px] leading-snug text-ink-3">{note}</span>}
      {points && (
        <span aria-hidden className="mt-auto flex h-11 items-end gap-1 pt-3">
          {points.map((p, i) => (
            <span key={i} className={cn("min-h-[3px] flex-1 rounded-xs", p === null ? "bg-line" : i === at ? "bg-(--abf)" : "bg-(--abl)")} style={{ height: `${Math.max(((p ?? 0) / top) * 100, 6)}%` }} />
          ))}
        </span>
      )}
    </Box>
  );
}
