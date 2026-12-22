"use client";

import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

/** One message. The person's own sit on the right in ink; replies sit on the left as plain text. */
export function ChatMessage({ role, busy, className, children }: { role: "user" | "assistant"; busy?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <div aria-busy={busy || undefined} className={cn("flex", role === "user" ? "justify-end" : "justify-start", className)}>
      <div className={cn("flex min-w-0 flex-col gap-2 text-[14px] leading-relaxed", role === "user" ? "max-w-[80%] rounded-card bg-ink px-3.5 py-2 text-paper" : "w-full text-ink")}>{children}</div>
    </div>
  );
}

type ChatComposerProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  disabled?: boolean;
  /** Buttons on the left of the bar: attach, dictate, choose a model. */
  tools?: React.ReactNode;
  className?: string;
};

/** The message box: grows to 200 px, Enter sends, Shift+Enter adds a line. */
export function ChatComposer({ value, onChange, onSubmit, placeholder = "Ask anything…", disabled, tools, className }: ChatComposerProps) {
  const ready = value.trim() !== "" && !disabled;
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) onSubmit();
      }}
      className={cn("flex flex-col gap-1 rounded-card bg-raised p-2 shadow-[inset_0_0_0_1px_var(--line-2)] focus-within:shadow-[inset_0_0_0_1px_var(--line-3)]", className)}
    >
      <textarea
        rows={1}
        value={value}
        placeholder={placeholder}
        aria-label="Message"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
            e.preventDefault();
            if (ready) onSubmit();
          }
        }}
        className="field-sizing-content max-h-[200px] min-h-9 w-full resize-none bg-transparent px-2 py-1.5 text-[14px] outline-none placeholder:text-ink-4"
      />
      <div className="flex items-center gap-1">
        {tools}
        <button type="submit" disabled={!ready} aria-label="Send message" className="ml-auto grid size-8 place-items-center rounded-pill bg-ink text-paper disabled:opacity-35 pointer-coarse:size-10">
          <ArrowUp aria-hidden className="size-4" />
        </button>
      </div>
    </form>
  );
}
