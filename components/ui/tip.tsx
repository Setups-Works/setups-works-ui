"use client";

import { Lightbulb, X } from "lucide-react";
import { useDismissed } from "@/hooks/use-dismissed";
import { cn } from "@/lib/utils";

/** One short hint about something the app already does. A new one each day, picked by the date; closing it hides it until tomorrow. */
export function Tip({ tips, today, className }: { tips: readonly string[]; /** yyyy-MM-dd */ today: string; className?: string }) {
  const [dismissed, dismiss] = useDismissed(`tip:${today}`);
  const tip = tips[Math.floor(Date.parse(today) / 86_400_000) % tips.length];
  if (dismissed || !tip) return null;
  return (
    <div role="note" className={cn("flex w-full items-center gap-2.5 rounded-tile bg-hover py-1 pr-1 pl-3 text-[13.5px] text-ink-2", className)}>
      <Lightbulb aria-hidden className="size-4 shrink-0 text-ink-3" />
      <p className="min-w-0 flex-1 py-1">
        <span className="font-medium text-ink">Tip:</span> {tip}
      </p>
      <button type="button" aria-label="Hide today’s tip" onClick={dismiss} className="grid size-8 shrink-0 place-items-center rounded-tab text-ink-3 hover:bg-hover hover:text-ink pointer-coarse:size-10">
        <X aria-hidden className="size-4" />
      </button>
    </div>
  );
}
