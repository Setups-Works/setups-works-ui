"use client";

import { useState } from "react";
import { TaskRow } from "@/components/ui/task-row";

export default function TaskRowDemo() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Send the November invoice", done: false, meta: "20 Dec", overdue: true },
    { id: 2, title: "Book train tickets", done: false, meta: "Today" },
    { id: 3, title: "Water the plants", done: true, meta: "Today" },
  ]);
  return (
    <ul className="w-full max-w-[420px]">
      {tasks.map((t) => (
        <TaskRow
          key={t.id}
          {...t}
          onDoneChange={(done) => setTasks((all) => all.map((x) => (x.id === t.id ? { ...x, done } : x)))}
          onDelete={() => setTasks((all) => all.filter((x) => x.id !== t.id))}
        />
      ))}
    </ul>
  );
}
