"use client";

import { useState } from "react";
import { QuickAdd } from "@/components/ui/quick-add";
import { TaskRow } from "@/components/ui/task-row";
import { dayLabel, timeLabel, type ParsedTask } from "@/lib/task-text";

const TODAY = "2026-12-22";

export default function QuickAddDemo() {
  const [tasks, setTasks] = useState<(ParsedTask & { done: boolean })[]>([{ title: "Book train tickets", due: TODAY, done: false }]);
  return (
    <div className="w-full max-w-[520px]">
      <QuickAdd today={TODAY} onAdd={(t) => setTasks((all) => [...all, { ...t, done: false }])} />
      <ul className="mt-3">
        {tasks.map((t, i) => (
          <TaskRow
            key={i}
            title={t.title}
            done={t.done}
            meta={t.due && [dayLabel(t.due, TODAY), t.time && timeLabel(t.time)].filter(Boolean).join(", ")}
            onDoneChange={(done) => setTasks((all) => all.map((x, n) => (n === i ? { ...x, done } : x)))}
          />
        ))}
      </ul>
    </div>
  );
}
