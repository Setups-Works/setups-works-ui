"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type InlineEditorProps = {
  /** Names the text box: “Edit your message”. */
  label: string;
  initial: string;
  /** Give this to edit a title as well. */
  initialTitle?: string;
  saveLabel?: string;
  /** Throw to say it failed: the editor stays open with the text in it. */
  onSave: (text: string, title: string) => void | Promise<void>;
  onCancel: () => void;
  /** Enter saves and Shift + Enter adds a line, as in a chat. */
  enterSaves?: boolean;
  className?: string;
};

/** Changes something where it stands, without a dialog. Esc cancels, and a failed save keeps the text. */
export function InlineEditor({ label, initial, initialTitle, saveLabel = "Save", onSave, onCancel, enterSaves, className }: InlineEditorProps) {
  const [text, setText] = useState(initial);
  const [title, setTitle] = useState(initialTitle ?? "");
  const [state, setState] = useState<"idle" | "saving" | "failed">("idle");
  const ready = state !== "saving" && (text.trim() !== "" || title.trim() !== "");

  const save = async () => {
    if (!ready) return;
    setState("saving");
    try {
      await onSave(text.trim(), title.trim());
      setState("idle");
    } catch {
      setState("failed");
    }
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        void save();
      }}
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation(); // so a dialog around it stays open
        onCancel();
      }}
      className={cn("grid w-full gap-2 text-ink", className)}
    >
      {initialTitle !== undefined && <Input aria-label="Title" value={title} maxLength={200} onChange={(e) => setTitle(e.target.value)} className="font-medium" />}
      <Textarea
        autoFocus
        aria-label={label}
        value={text}
        maxLength={10000}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (!enterSaves || e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
          e.preventDefault();
          void save();
        }}
        className="min-h-[84px]"
      />
      {state === "failed" && (
        <p role="alert" className="text-[12.5px] text-critical">
          Couldn’t save that change. Your text is still here.
        </p>
      )}
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" loading={state === "saving"} disabled={!ready}>
          {saveLabel}
        </Button>
      </div>
    </form>
  );
}
