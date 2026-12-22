"use client";

import { useState } from "react";
import { MonthCalendar } from "@/components/ui/month-calendar";

const ENTRIES = { "2026-12-02": 1, "2026-12-07": 2, "2026-12-13": 1, "2026-12-18": 3, "2026-12-20": 1, "2026-12-21": 1 };

export default function MonthCalendarDemo() {
  const [day, setDay] = useState("2026-12-21");
  return <MonthCalendar value={day} onChange={setDay} today="2026-12-22" max="2026-12-22" counts={ENTRIES} noun={["entry", "entries"]} />;
}
