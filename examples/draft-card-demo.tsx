"use client";

import { ListChecks } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DraftCard } from "@/components/ui/draft-card";

export default function DraftCardDemo() {
  const [created, setCreated] = useState(false);
  return (
    <DraftCard
      className="max-w-[440px]"
      icon={<ListChecks />}
      kind="Task"
      title="Send the November invoice"
      facts={["Due today", "High priority"]}
      confirmLabel="Create task"
      onConfirm={() => setCreated(true)}
      done={
        created && (
          <Button variant="outline" onClick={() => setCreated(false)}>
            Undo
          </Button>
        )
      }
    >
      Attach the timesheet and copy the accounts team.
    </DraftCard>
  );
}
