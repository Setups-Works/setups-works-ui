import { Check, LoaderCircle, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

/** One line of what the app or an assistant is doing: an icon, the words, and how it ended. Read out politely. */
export function ActivityLine({ icon, state, children, className }: { icon?: React.ReactNode; state: "running" | "done" | "error"; children: React.ReactNode; className?: string }) {
  return (
    <p role="status" className={cn("flex items-center gap-2.5 rounded-ctl bg-hover px-3 py-2 text-[13px] text-ink-2", className)}>
      {icon && (
        <span aria-hidden className="grid size-6 shrink-0 place-items-center rounded-tab bg-raised shadow-[inset_0_0_0_1px_var(--line)] [&_svg]:size-3.5">
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {state === "running" && <LoaderCircle aria-label="In progress" className="size-3.5 shrink-0 animate-spin text-ink-3" />}
      {state === "done" && <Check aria-label="Done" className="size-3.5 shrink-0 text-ink-3" />}
      {state === "error" && <TriangleAlert aria-label="Failed" className="size-3.5 shrink-0 text-critical" />}
    </p>
  );
}
