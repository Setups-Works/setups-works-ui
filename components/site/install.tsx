"use client";

import { useSyncExternalStore } from "react";
import { CopyButton } from "@/components/site/copy-button";
import { CopyPrompt } from "@/components/site/copy-prompt";
import { Segmented } from "@/components/ui/choice";

const RUN = { npm: "npx shadcn@latest", pnpm: "pnpm dlx shadcn@latest", yarn: "yarn dlx shadcn@latest", bun: "bunx --bun shadcn@latest" };
type Manager = keyof typeof RUN;

const listeners = new Set<() => void>();
const read = (): Manager => {
  try {
    const saved = localStorage.getItem("pm");
    if (saved && saved in RUN) return saved as Manager;
  } catch {
    // storage is blocked: npm it is
  }
  return "npm";
};

/** The add command for one or more items, in the reader's package manager. The choice is kept for every page. `prompt` adds a button that copies the same job as a request for a coding agent. */
export function InstallCommand({ urls, command, prompt }: { urls?: string[]; command?: string; prompt?: string }) {
  const pm = useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => "npm" as const,
  );
  const text = `${RUN[pm]} ${command ?? `add ${urls?.join(" ")}`}`;
  return (
    <div className="min-w-0 rounded-tile bg-side shadow-[inset_0_0_0_1px_var(--line)]">
      <div className="flex flex-wrap items-center justify-between border-b border-line p-1">
        <Segmented
          aria-label="Package manager"
          className="bg-transparent"
          value={pm}
          onValueChange={(v) => {
            try {
              localStorage.setItem("pm", v);
            } catch {
              return;
            }
            listeners.forEach((l) => l());
          }}
          options={Object.keys(RUN).map((v) => ({ value: v, label: v }))}
        />
        <div className="ml-auto flex items-center">
          {prompt && <CopyPrompt prompt={prompt.replaceAll("{{command}}", text)} />}
          <CopyButton text={text} label="Copy command" />
        </div>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-[12.5px]">{text}</pre>
    </div>
  );
}
