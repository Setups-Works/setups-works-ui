"use client";

import { Check, Sparkles } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { useCopy } from "@/hooks/use-copy";

/** Copies a request to paste into a coding agent. */
export function CopyPrompt({ prompt, label = "Copy prompt", ...props }: { prompt: string; label?: string } & Omit<ButtonProps, "onClick" | "children" | "prompt">) {
  const { copied, copy } = useCopy();
  return (
    <Button
      variant="ghost"
      title="Copy a prompt for Claude Code, Cursor or Codex"
      {...props}
      onClick={async () => {
        if (!(await copy(prompt))) toast.error("Couldn’t copy. Your browser blocked it.");
      }}
    >
      {copied ? <Check aria-hidden className="size-3.5" /> : <Sparkles aria-hidden className="size-3.5" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </Button>
  );
}
