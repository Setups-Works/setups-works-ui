"use client";

import { Lightbulb, Search, Zap } from "lucide-react";
import { useState } from "react";
import { ReplyOptions, type ReplyMode } from "@/components/ui/reply-options";

const MODES: ReplyMode[] = [
  { value: "quick", label: "Quick", note: "Fast answers for everyday questions", icon: <Zap /> },
  { value: "think", label: "Think longer", note: "Works through harder questions first", icon: <Lightbulb /> },
  { value: "research", label: "Research", note: "Reads several pages and writes a report", icon: <Search />, needsWeb: true },
];

export default function ReplyOptionsDemo() {
  const [mode, setMode] = useState("think");
  const [web, setWeb] = useState(true);
  return <ReplyOptions modes={MODES} value={mode} onValueChange={setMode} web={web} onWebChange={setWeb} />;
}
