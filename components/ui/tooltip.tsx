"use client";

import { Tooltip as T } from "radix-ui";
import { cn } from "@/lib/utils";

/** Wrap the app once. Moving between neighbouring tooltips skips the delay. */
export function TooltipProvider({ delayDuration = 300, ...props }: React.ComponentProps<typeof T.Provider>) {
  return <T.Provider delayDuration={delayDuration} {...props} />;
}

export const Tooltip = T.Root;
export const TooltipTrigger = T.Trigger;

/** A short hint on hover or focus. Never put anything here that a person needs to finish the task. */
export function TooltipContent({ className, sideOffset = 6, ...props }: React.ComponentProps<typeof T.Content>) {
  return (
    <T.Portal>
      <T.Content sideOffset={sideOffset} className={cn("sw-pop z-50 flex w-fit max-w-[260px] items-center gap-2 rounded-tab bg-ink px-2.5 py-1.5 text-[12px] text-paper", className)} {...props} />
    </T.Portal>
  );
}
