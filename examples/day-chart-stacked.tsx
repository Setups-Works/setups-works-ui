"use client";

import { DayChart } from "@/components/ui/day-chart";

const DAYS = Array.from({ length: 14 }, (_, i) => `${i + 9} Dec`);

export default function DayChartStacked() {
  return (
    <DayChart
      className="max-w-[560px]"
      label="Bills a day by how they were paid"
      days={DAYS}
      series={[
        { name: "UPI", values: [52, 58, 70, 81, 36, 55, 60, 64, 69, 84, 90, 33, 66, 74] },
        { name: "Cash", values: [31, 33, 36, 40, 19, 32, 34, 34, 35, 41, 42, 18, 34, 36] },
        { name: "Card", values: [13, 13, 15, 17, 7, 12, 13, 14, 14, 18, 19, 7, 14, 16] },
      ]}
    />
  );
}
