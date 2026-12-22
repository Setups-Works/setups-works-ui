"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCopy } from "@/hooks/use-copy";
import { cn } from "@/lib/utils";

const COLLAPSE_AT = 14;

/** Code in a message or a note: the language, a copy button, and long code folded away. Pass highlighted code as children if you have it. */
export function Snippet({ code, lang = "text", children, className }: { code: string; lang?: string; children?: React.ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const { copied, copy } = useCopy();
  const lines = code.trimEnd().split("\n").length;
  const long = lines > COLLAPSE_AT;
  return (
    <div className={cn("w-full min-w-0 overflow-hidden rounded-tile bg-side shadow-[inset_0_0_0_1px_var(--line)]", className)}>
      <div className="flex items-center justify-between border-b border-line py-0.5 pr-1 pl-3.5">
        <span className="font-mono text-[12px] text-ink-3">{lang}</span>
        <Button variant="ghost" size="icon" aria-label={copied ? "Copied" : "Copy code"} onClick={() => copy(code)}>
          {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
        </Button>
      </div>
      <pre tabIndex={0} aria-label={`${lang} code`} className={cn("overflow-x-auto p-3.5 font-mono text-[12.5px] leading-[1.65]", long && !open && "max-h-[260px] overflow-y-hidden")}>
        <code>{children ?? code.trimEnd()}</code>
      </pre>
      {long && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="h-9 w-full border-t border-line text-[12.5px] text-ink-2 hover:bg-hover hover:text-ink">
          {open ? "Show less" : `Show all ${lines} lines`}
        </button>
      )}
    </div>
  );
}
