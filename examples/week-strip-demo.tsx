import { streakOf, WeekStrip } from "@/components/ui/week-strip";

const WROTE = ["2026-12-16", "2026-12-18", "2026-12-20", "2026-12-21"];
const TODAY = "2026-12-22";

export default function WeekStripDemo() {
  return (
    <div className="w-full max-w-[340px]">
      <p className="mb-3 text-[13.5px] text-ink-2">{streakOf(WROTE, TODAY)} days in a row</p>
      <WeekStrip marked={WROTE} today={TODAY} markedLabel="entry written" />
    </div>
  );
}
