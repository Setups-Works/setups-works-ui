"use client";

import { CircleCheck, Megaphone, TriangleAlert, X } from "lucide-react";
import { useDismissed } from "@/hooks/use-dismissed";
import { cn } from "@/lib/utils";

const TONE = {
  info: { Icon: Megaphone, tint: "at-blue" },
  success: { Icon: CircleCheck, tint: "at-green" },
  warning: { Icon: TriangleAlert, tint: "at-amber" },
} as const;

/** A notice across the top of the app, for everyone. Closing it is remembered on this device by its id. */
export function Announcement({ id, tone = "info", children, action, className }: { id: string; tone?: keyof typeof TONE; children: React.ReactNode; action?: React.ReactNode; className?: string }) {
  const [dismissed, dismiss] = useDismissed(`announcement:${id}`);
  if (dismissed) return null;
  const { Icon, tint } = TONE[tone];
  return (
    <div role="status" className={cn(tint, "tint flex w-full items-center gap-3 rounded-tile py-1.5 pr-1.5 pl-3.5 text-[13.5px]", className)}>
      <Icon aria-hidden className="size-4 shrink-0" />
      <div className="min-w-0 flex-1 py-1 [overflow-wrap:anywhere]">{children}</div>
      {action}
      <button type="button" aria-label="Close this notice" onClick={dismiss} className="grid size-8 shrink-0 place-items-center rounded-tab hover:bg-hover pointer-coarse:size-10">
        <X aria-hidden className="size-4" />
      </button>
    </div>
  );
}
