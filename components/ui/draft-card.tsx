"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DraftCardProps = {
  icon?: React.ReactNode;
  /** What it will become, such as “Task” or “Email”. */
  kind: string;
  title?: React.ReactNode;
  /** The words to check before saying yes. */
  children?: React.ReactNode;
  /** Short facts under it: due today, repeats weekly. */
  facts?: readonly string[];
  /** Exactly what pressing the button does: “Create task”, “Send email”. */
  confirmLabel: string;
  onConfirm: () => void;
  onDiscard?: () => void;
  pending?: boolean;
  /** Once it is done, show this in place of the buttons, usually a link to the result. */
  done?: React.ReactNode | false;
  error?: string;
  className?: string;
};

/** Something an assistant prepared, waiting for a yes. Nothing is saved or sent until the person presses the button. */
export function DraftCard({ icon, kind, title, children, facts, confirmLabel, onConfirm, onDiscard, pending, done, error, className }: DraftCardProps) {
  return (
    <section aria-label={`${kind} ${done ? "done" : "draft"}`} className={cn("w-full rounded-card bg-raised p-4 text-[14px] shadow-[inset_0_0_0_1px_var(--line-2)]", className)}>
      <p className="flex items-center gap-2 text-[12.5px] text-ink-3">
        <span aria-hidden className="grid size-6 place-items-center rounded-tab bg-hover text-ink-2 [&_svg]:size-3.5">
          {done ? <Check /> : icon}
        </span>
        {kind} · {done ? "done" : "draft"}
      </p>
      {title && <p className="mt-2 font-medium">{title}</p>}
      {children && <div className="mt-1 text-[13.5px] whitespace-pre-line text-ink-2">{children}</div>}
      {facts && facts.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {facts.map((f) => (
            <li key={f} className="rounded-pill bg-hover px-2.5 py-0.5 text-[12.5px] text-ink-2">
              {f}
            </li>
          ))}
        </ul>
      )}
      {error && (
        <p role="alert" className="mt-2 text-[12.5px] text-critical">
          {error}
        </p>
      )}
      <div className="mt-3 flex items-center gap-2" aria-live="polite">
        {done || (
          <>
            <Button loading={pending} onClick={onConfirm}>
              {confirmLabel}
            </Button>
            {onDiscard && (
              <Button variant="ghost" disabled={pending} onClick={onDiscard}>
                Discard
              </Button>
            )}
          </>
        )}
      </div>
    </section>
  );
}
