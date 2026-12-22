"use client";

import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { audioClock } from "@/lib/audio";

const BARS = [0.5, 0.9, 0.6, 1, 0.45, 0.8, 0.55];

/** Voice recording control. While recording it shows a live dot, the time and Stop, so it is plain the microphone is on. */
export function RecordButton({ recording, seconds, onToggle, label = "Record" }: { recording: boolean; seconds: number; onToggle: () => void; label?: string }) {
  if (!recording) {
    return (
      <Button variant="outline" onClick={onToggle}>
        <Mic aria-hidden className="size-3.5" />
        {label}
      </Button>
    );
  }
  return (
    <button type="button" onClick={onToggle} aria-label="Stop recording" className="at-red tint inline-flex h-10 items-center gap-2.5 rounded-pill py-1 pr-1 pl-3.5">
      <span aria-hidden className="relative flex size-2.5">
        <span className="absolute inset-0 animate-ping rounded-pill bg-critical/60 motion-reduce:hidden" />
        <span className="relative size-2.5 rounded-pill bg-critical" />
      </span>
      <span aria-hidden className="flex h-4 items-center gap-[2px]">
        {BARS.map((h, i) => (
          <span key={i} className="w-[3px] animate-pulse rounded-pill bg-current opacity-70" style={{ height: `${h * 100}%`, animationDelay: `${i * 110}ms` }} />
        ))}
      </span>
      <span role="timer" className="font-mono text-[13px] tabular-nums">
        {audioClock(seconds)}
      </span>
      <span aria-hidden className="grid size-8 place-items-center rounded-pill bg-critical text-paper">
        <Square className="size-3 fill-current" />
      </span>
    </button>
  );
}
