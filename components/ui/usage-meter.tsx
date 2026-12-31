import { Progress } from "@/components/ui/progress";
import { formatCount } from "@/lib/format";
import { cn } from "@/lib/utils";

/** How much of a limit is used, and what happens next. */
export function UsageMeter({ label, value, max, note, className }: { label: string; value: number; max: number; /** When it resets, or what to do at the limit. */ note?: string; className?: string }) {
  return (
    <div className={cn("rounded-card bg-raised p-4 shadow-[inset_0_0_0_1px_var(--line)]", className)}>
      <p className="text-[13px] text-ink-2">{label}</p>
      <p className="mt-1">
        <span className="text-[20px] font-semibold tabular-nums">{formatCount(value)}</span> <span className="text-[13.5px] text-ink-3">of {formatCount(max)}</span>
      </p>
      <Progress value={value} max={max} label={label} className="my-2" />
      {note && <p className="text-[12.5px] text-ink-3">{note}</p>}
    </div>
  );
}
