"use client";

import { Check, Copy, GitBranch, RotateCw, Square, StickyNote, Volume2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/hooks/use-copy";
import { useReadAloud } from "@/hooks/use-read-aloud";
import { cn } from "@/lib/utils";

function Act({ label, onClick, disabled, children }: { label: string; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <Button variant="ghost" size="icon" aria-label={label} title={label} disabled={disabled} onClick={onClick} className="text-ink-3 [&_svg]:size-3.5">
      {children}
    </Button>
  );
}

type ReplyActionsProps = {
  /** The reply as plain words, for copying and reading aloud. */
  text: string;
  /** Resolves to whether it was saved. */
  onSaveNote?: () => Promise<boolean>;
  /** Only for the newest reply. */
  onRedo?: () => void;
  onBranch?: () => void;
  className?: string;
};

/** Small buttons under a reply: copy it, keep it as a note, hear it, have it written again, or go on from it in a sub chat. */
export function ReplyActions({ text, onSaveNote, onRedo, onBranch, className }: ReplyActionsProps) {
  const { copied, failed, copy } = useCopy();
  const aloud = useReadAloud(text);
  const [note, setNote] = useState<"idle" | "saving" | "saved" | "failed">("idle");
  return (
    <div role="group" aria-label="Reply actions" className={cn("-ml-2 flex items-center", className)}>
      <Act label={copied ? "Copied" : "Copy reply"} onClick={() => void copy(text)}>
        {copied ? <Check aria-hidden /> : <Copy aria-hidden />}
      </Act>
      {onSaveNote && (
        <Act
          label={note === "saved" ? "Saved to notes" : "Save to a note"}
          disabled={note === "saving" || note === "saved"}
          onClick={async () => {
            setNote("saving");
            setNote((await onSaveNote().catch(() => false)) ? "saved" : "failed");
          }}
        >
          {note === "saved" ? <Check aria-hidden /> : <StickyNote aria-hidden />}
        </Act>
      )}
      {aloud.can && (
        <Act label={aloud.speaking ? "Stop reading aloud" : "Read aloud"} onClick={aloud.toggle}>
          {aloud.speaking ? <Square aria-hidden /> : <Volume2 aria-hidden />}
        </Act>
      )}
      {onRedo && (
        <Act label="Write this answer again" onClick={onRedo}>
          <RotateCw aria-hidden />
        </Act>
      )}
      {onBranch && (
        <Act label="Start a sub chat from here" onClick={onBranch}>
          <GitBranch aria-hidden />
        </Act>
      )}
      <span role="status" className="ml-1.5 text-[12.5px] text-ink-3">
        {failed ? "Couldn’t copy." : note === "failed" ? "Couldn’t save the note. Try again." : ""}
        <span className="sr-only">{copied ? "Copied" : note === "saved" ? "Saved to notes" : ""}</span>
      </span>
    </div>
  );
}
