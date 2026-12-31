"use client";

import { Bell, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ReminderCardProps = {
  title: string;
  /** Why it is here now: “Due at 4 pm”. */
  note: string;
  href?: string;
  onDone: () => void;
  onSnooze: () => void;
  snoozeLabel?: string;
  onDismiss: () => void;
  className?: string;
};

/** Something whose time has come. It stays until the person finishes it, puts it off or closes it. */
export function ReminderCard({ title, note, href, onDone, onSnooze, snoozeLabel = "Snooze 10 min", onDismiss, className }: ReminderCardProps) {
  return (
    <div role="status" className={cn("w-full rounded-card bg-raised p-3.5 shadow-pop", className)}>
      <div className="flex items-start gap-3">
        <span aria-hidden className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-ctl bg-hover text-ink-2">
          <Bell className="size-4" />
        </span>
        <div className="min-w-0 flex-1">
          {href ? (
            <a href={href} className="block text-[14.5px] font-semibold [overflow-wrap:anywhere] hover:underline hover:underline-offset-2">
              {title}
            </a>
          ) : (
            <p className="text-[14.5px] font-semibold [overflow-wrap:anywhere]">{title}</p>
          )}
          <p className="mt-0.5 text-[13px] text-ink-3">{note}</p>
        </div>
        <Button variant="ghost" size="icon" aria-label={`Dismiss reminder: ${title}`} onClick={onDismiss} className="-mt-1 -mr-1">
          <X aria-hidden className="size-4" />
        </Button>
      </div>
      <div className="mt-3 flex gap-2">
        <Button onClick={onDone}>Mark done</Button>
        <Button variant="outline" onClick={onSnooze}>
          {snoozeLabel}
        </Button>
      </div>
    </div>
  );
}

/** Holds the cards in the top right corner. Past `max` it says how many more there are, so they never cover the page. */
export function ReminderStack({ children, max = 3, className }: { children: React.ReactNode[]; max?: number; className?: string }) {
  if (!children.length) return null;
  return (
    <section aria-label="Reminders" className={cn("fixed top-16 right-4 z-40 grid w-[340px] max-w-[calc(100vw-32px)] gap-2.5", className)}>
      {children.slice(0, max)}
      {children.length > max && <p className="text-right text-[13px] text-ink-3">and {children.length - max} more</p>}
    </section>
  );
}
