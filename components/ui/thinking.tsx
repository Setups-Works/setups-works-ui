import { cn } from "@/lib/utils";

/** What shows before the first words of a reply arrive. The dot breathes, and stands still for people who ask for less motion. */
export function Thinking({ children = "Thinking…", className }: { /** Say what is happening when you know: “Reading your notes…” */ children?: React.ReactNode; className?: string }) {
  return (
    <p role="status" className={cn("flex min-h-6 items-center gap-2.5 text-[14px] text-ink-2", className)}>
      <span aria-hidden className="size-2 shrink-0 animate-pulse rounded-pill bg-ink" />
      {children}
    </p>
  );
}
