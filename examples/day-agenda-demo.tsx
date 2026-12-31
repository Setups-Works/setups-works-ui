"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { DayAgenda, type AgendaItem } from "@/components/ui/day-agenda";

const TODAY = "2026-12-22";
const ITEMS: AgendaItem[] = [
  { id: "1", kind: "task", title: "Send the November invoice", day: "2026-12-20" },
  { id: "2", kind: "event", title: "Call with the architect", day: TODAY, time: "09:30", done: true },
  { id: "3", kind: "event", title: "Dentist", day: TODAY, time: "16:00" },
  { id: "4", kind: "task", title: "Pick up the parcel", day: TODAY, time: "18:00" },
  { id: "5", kind: "task", title: "Water the plants", day: TODAY, done: true },
  { id: "6", kind: "event", title: "Office closed", day: "2026-12-25" },
  { id: "7", kind: "task", title: "Pack for the trip", day: "2026-12-24" },
];

export default function DayAgendaDemo() {
  const [items, setItems] = useState(ITEMS);
  const [day, setDay] = useState(TODAY);
  return (
    <Card className="w-full max-w-[560px]">
      <DayAgenda items={items} today={TODAY} day={day} onDayChange={setDay} onDoneChange={(id, done) => setItems((all) => all.map((i) => (i.id === id ? { ...i, done } : i)))} />
    </Card>
  );
}
