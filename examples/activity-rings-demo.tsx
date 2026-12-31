import { ActivityRings } from "@/components/ui/activity-rings";

export default function ActivityRingsDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8">
      <ActivityRings
        rings={[
          { label: "Steps", value: 74, tint: "green" },
          { label: "Sleep", value: 86, tint: "violet" },
        ]}
      />
      <dl className="grid gap-4">
        <div>
          <dt className="text-[13px] text-ink-3">Steps</dt>
          <dd className="text-[26px] leading-tight font-semibold tabular-nums">7,412</dd>
          <dd className="text-[12.5px] text-ink-3">74% of 10,000</dd>
        </div>
        <div>
          <dt className="text-[13px] text-ink-3">Sleep</dt>
          <dd className="text-[26px] leading-tight font-semibold tabular-nums">6 h 53 min</dd>
          <dd className="text-[12.5px] text-ink-3">86% of 8 h</dd>
        </div>
      </dl>
    </div>
  );
}
