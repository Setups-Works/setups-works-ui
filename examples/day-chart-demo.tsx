"use client";

import { DayChart } from "@/components/ui/day-chart";

const DAYS = Array.from({ length: 14 }, (_, i) => `${i + 9} Dec`);

export default function DayChartDemo() {
  return <DayChart className="max-w-[560px]" label="Bills a day" days={DAYS} series={[{ name: "Bills", values: [96, 104, 121, 138, 62, 99, 107, 112, 118, 143, 151, 58, 114, 126] }]} />;
}
