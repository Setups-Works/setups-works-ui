import { Check, LoaderCircle, TriangleAlert } from "lucide-react";
import type { SaveState } from "@/hooks/use-autosave";
import { cn } from "@/lib/utils";

/** Says whether your work is safe: saving, saved, or not saved and why. Pair it with useAutosave. */
export function SaveStatus({ state, className }: { state: SaveState; className?: string }) {
  return (
    <span role="status" className={cn("inline-flex h-6 items-center gap-1.5 text-[12.5px] text-ink-3 [&_svg]:size-3.5", state === "error" && "text-critical", className)}>
      {state === "saving" && (
        <>
          <LoaderCircle aria-hidden className="animate-spin motion-reduce:animate-none" /> Saving…
        </>
      )}
      {state === "saved" && (
        <>
          <Check aria-hidden /> Saved
        </>
      )}
      {state === "error" && (
        <>
          <TriangleAlert aria-hidden /> Not saved. Check your connection.
        </>
      )}
    </span>
  );
}
