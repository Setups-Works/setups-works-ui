"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ResearchSteps, type ResearchStep } from "@/components/ui/research-steps";

const STEPS: ResearchStep[] = [
  { kind: "search", text: "best time to repot a fern" },
  { kind: "read", text: "example.org" },
  { kind: "read", text: "example.com" },
];

export default function ResearchStepsDemo() {
  const [folded, setFolded] = useState(false);
  return (
    <div className="flex w-full max-w-[380px] flex-col items-start gap-4">
      <ResearchSteps steps={STEPS} folded={folded} />
      <Button variant="outline" onClick={() => setFolded(!folded)}>
        {folded ? "Back to looking it up" : "Start the answer"}
      </Button>
    </div>
  );
}
