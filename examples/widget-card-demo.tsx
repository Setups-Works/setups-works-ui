"use client";

import { useState } from "react";
import { WidgetCard } from "@/components/ui/widget-card";

export default function WidgetCardDemo() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <div className="flex w-full flex-wrap justify-center gap-4">
      <WidgetCard
        className="max-w-[329px]"
        title="Today"
        tint="green"
        onDoneChange={(id, on) => setDone((d) => (on ? [...d, id] : d.filter((x) => x !== id)))}
        blocks={[
          {
            id: "tasks",
            lines: [
              { id: "1", title: "Send the November invoice", detail: "Overdue", late: true, done: done.includes("1") },
              { id: "2", title: "Book train tickets", done: done.includes("2") },
              { id: "3", title: "Call the electrician", detail: "4 pm", done: done.includes("3") },
            ],
          },
        ]}
      />
      <WidgetCard size="small" title="Goa" tint="amber" blocks={[{ id: "days", lines: [{ id: "d", title: "12 days", detail: "3 January", big: true }] }]} />
    </div>
  );
}
