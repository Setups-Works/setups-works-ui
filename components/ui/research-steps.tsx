import { BookOpen, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type ResearchStep = { kind: "search" | "read"; /** The words searched for, or the site being read. */ text: string };

const SHOWN = 4;

/** What an assistant is looking up, newest last. Once the answer starts it folds into one line, so the text stands still. */
export function ResearchSteps({ steps, folded, className }: { steps: readonly ResearchStep[]; /** Turn on when the answer starts. */ folded?: boolean; className?: string }) {
  if (!steps.length) return null;
  const pages = steps.filter((s) => s.kind === "read").length;
  if (folded)
    return (
      <p className={cn("flex items-center gap-2 text-[13px] text-ink-3", className)}>
        <Search aria-hidden className="size-3.5 shrink-0" />
        {pages ? `Read ${pages} ${pages === 1 ? "page" : "pages"}` : "Searched the web"}
      </p>
    );
  const first = Math.max(0, steps.length - SHOWN);
  return (
    <ul aria-label="Looking it up" aria-live="polite" className={cn("flex flex-col gap-1.5 text-[13px] text-ink-3", className)}>
      {steps.slice(first).map((s, i) => {
        const Icon = s.kind === "read" ? BookOpen : Search;
        return (
          <li key={first + i} className={cn("flex min-w-0 items-center gap-2", first + i === steps.length - 1 && "animate-pulse text-ink-2")}>
            <Icon aria-hidden className="size-3.5 shrink-0" />
            <span className="truncate">{s.kind === "read" ? `Reading ${s.text}` : `Searching for “${s.text}”`}</span>
          </li>
        );
      })}
    </ul>
  );
}
