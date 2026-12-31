"use client";

import { format, parseISO } from "date-fns";
import { Flame, Footprints, Heart, HeartPulse, MapPin, Moon } from "lucide-react";
import { useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { ActivityRings, type ActivityRing } from "@/components/ui/activity-rings";
import { AppShell } from "@/components/ui/app-shell";
import { Card } from "@/components/ui/card";
import { MetricCard } from "@/components/ui/metric-card";
import { PageHeader } from "@/components/ui/page-header";
import { formatCount } from "@/lib/format";

type Day = { day: string; steps: number; sleep: number; metres: number; energy: number; heart: number; resting: number };
const WEEK: Day[] = [
  { day: "2026-12-16", steps: 5204, sleep: 410, metres: 3600, energy: 310, heart: 74, resting: 61 },
  { day: "2026-12-17", steps: 6120, sleep: 432, metres: 4300, energy: 342, heart: 73, resting: 60 },
  { day: "2026-12-18", steps: 10350, sleep: 388, metres: 7400, energy: 505, heart: 79, resting: 62 },
  { day: "2026-12-19", steps: 4910, sleep: 485, metres: 3400, energy: 290, heart: 71, resting: 61 },
  { day: "2026-12-20", steps: 3280, sleep: 502, metres: 2300, energy: 240, heart: 70, resting: 60 },
  { day: "2026-12-21", steps: 9120, sleep: 420, metres: 6500, energy: 460, heart: 77, resting: 59 },
  { day: "2026-12-22", steps: 7412, sleep: 413, metres: 5200, energy: 388, heart: 75, resting: 60 },
];
const GOAL = { steps: 10000, sleep: 480 };

const duration = (minutes: number) => [Math.floor(minutes / 60) && `${Math.floor(minutes / 60)} h`, minutes % 60 && `${minutes % 60} min`].filter(Boolean).join(" ") || "0 min";
const kilometres = (metres: number) => `${Math.round(metres / 100) / 10} km`;
const rings = (d: Day): ActivityRing[] => [
  { label: "Steps", value: (d.steps / GOAL.steps) * 100, tint: "green" },
  { label: "Sleep", value: (d.sleep / GOAL.sleep) * 100, tint: "violet" },
];

const FIGURES = [
  { key: "steps", label: "Steps", icon: <Footprints />, tint: "green", say: formatCount },
  { key: "sleep", label: "Sleep", icon: <Moon />, tint: "violet", say: duration },
  { key: "metres", label: "Distance", icon: <MapPin />, tint: "blue", say: kilometres },
  { key: "energy", label: "Active energy", icon: <Flame />, tint: "amber", say: (n: number) => `${formatCount(n)} kcal` },
  { key: "heart", label: "Heart rate", icon: <Heart />, tint: "red", say: (n: number) => `${n} bpm` },
  { key: "resting", label: "Resting heart rate", icon: <HeartPulse />, tint: "pink", say: (n: number) => `${n} bpm` },
] as const;

/** Compared with the average of the week, in words. */
function compare(points: number[], at: number): string {
  const usual = points.reduce((a, b) => a + b, 0) / points.length;
  const by = Math.round((points[at]! / usual - 1) * 100);
  if (Math.abs(by) < 5) return "About the same as usual";
  return `${Math.abs(by)}% ${by > 0 ? "more" : "less"} than usual`;
}

export default function Health() {
  const [at, setAt] = useState(WEEK.length - 1);
  const day = WEEK[at]!;
  const left = GOAL.steps - day.steps;
  const goals = [
    { label: "Steps", tint: "at-green", value: formatCount(day.steps), pct: (day.steps / GOAL.steps) * 100, goal: formatCount(GOAL.steps) },
    { label: "Sleep", tint: "at-violet", value: duration(day.sleep), pct: (day.sleep / GOAL.sleep) * 100, goal: duration(GOAL.sleep) },
  ];

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/health" width="workspace">
      <PageHeader title="Health" description="Synced from your phone, 22 Dec at 7:40 am" />

      <Card className="flex items-center gap-x-9 gap-y-5 max-sm:flex-col">
        <ActivityRings rings={rings(day)} />
        <div className="flex w-full min-w-0 flex-1 flex-col gap-4">
          <dl className="grid grid-cols-2 gap-4">
            {goals.map((g) => (
              <div key={g.label} className={g.tint}>
                <dt className="flex items-center gap-2 text-[13px] text-ink-3">
                  <span aria-hidden className="size-2.5 rounded-pill bg-(--abf)" />
                  {g.label}
                </dt>
                <dd className="text-[clamp(22px,3vw,32px)] leading-tight font-semibold tracking-[-0.03em] tabular-nums">{g.value}</dd>
                <dd className="text-[12.5px] text-ink-3">
                  {Math.round(g.pct)}% of {g.goal}
                </dd>
              </div>
            ))}
          </dl>
          <p aria-live="polite" className="border-t border-line pt-3 text-[14px] text-ink-2">
            {left <= 0 ? "Step goal reached." : `${formatCount(left)} steps short of the goal.`} {day.sleep >= GOAL.sleep ? "A full night’s sleep." : `${duration(GOAL.sleep - day.sleep)} less sleep than planned.`}
          </p>
        </div>
      </Card>

      <div role="group" aria-label="Days of the week" className="mt-4 grid grid-cols-7 rounded-card bg-raised p-1.5 shadow-[inset_0_0_0_1px_var(--line)]">
        {WEEK.map((d, i) => (
          <button key={d.day} type="button" aria-pressed={i === at} aria-label={format(parseISO(d.day), "EEEE d MMMM")} onClick={() => setAt(i)} className="flex min-w-0 flex-col items-center gap-1.5 rounded-ctl py-2 text-[12px] text-ink-3 transition-colors duration-[140ms] hover:bg-hover aria-pressed:bg-hover aria-pressed:font-semibold aria-pressed:text-ink">
            {format(parseISO(d.day), "EEE")}
            <ActivityRings rings={rings(d)} size={36} stroke={3.6} gap={2} />
            <span className="tabular-nums">{format(parseISO(d.day), "d")}</span>
          </button>
        ))}
      </div>

      <section aria-label="Figures" className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {FIGURES.map((f) => {
          const points = WEEK.map((d) => d[f.key]);
          return <MetricCard key={f.key} label={f.label} icon={f.icon} tint={f.tint} value={f.say(day[f.key])} note={compare(points, at)} points={points} at={at} />;
        })}
      </section>
    </AppShell>
  );
}
