"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ReminderCard } from "@/components/ui/reminder-card";

export default function ReminderCardDemo() {
  const [said, setSaid] = useState("");
  if (said)
    return (
      <div className="flex items-center gap-3 text-[13.5px] text-ink-2">
        {said}
        <Button variant="outline" onClick={() => setSaid("")}>
          Show it again
        </Button>
      </div>
    );
  return <ReminderCard className="max-w-[340px]" title="Call the electrician" note="Due at 4 pm" onDone={() => setSaid("Marked done.")} onSnooze={() => setSaid("Back in 10 minutes.")} onDismiss={() => setSaid("Dismissed.")} />;
}
