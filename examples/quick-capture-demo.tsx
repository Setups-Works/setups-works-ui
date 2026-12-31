"use client";

import { ListChecks, NotebookPen, Sparkles } from "lucide-react";
import { useState } from "react";
import { QuickCapture, type CaptureMode } from "@/components/ui/quick-capture";

type Mode = "task" | "journal" | "ask";
const MODES: CaptureMode<Mode>[] = [
  { value: "task", label: "To-do", icon: <ListChecks />, placeholder: "Add a to-do…", submitLabel: "Add to-do" },
  { value: "journal", label: "Journal", icon: <NotebookPen />, placeholder: "How is today going?", submitLabel: "Save entry", maxLength: 50000 },
  { value: "ask", label: "Ask", icon: <Sparkles />, placeholder: "Ask anything…", submitLabel: "Ask" },
];
const SAID = { task: "Added to today.", journal: "Saved to today’s journal.", ask: "Your question opens in chat." };

export default function QuickCaptureDemo() {
  const [mode, setMode] = useState<Mode>("task");
  return <QuickCapture className="max-w-[560px]" modes={MODES} mode={mode} onModeChange={setMode} onSubmit={(_, m) => SAID[m]} />;
}
