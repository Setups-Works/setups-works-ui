import { ProgressRing } from "@/components/ui/progress-ring";

export default function ProgressRingDemo() {
  return (
    <ProgressRing value={60} label="Tasks done today">
      <span className="text-[26px] leading-none font-semibold tabular-nums">3/5</span>
      <span className="mt-1 text-[12px] text-ink-3">done</span>
    </ProgressRing>
  );
}
