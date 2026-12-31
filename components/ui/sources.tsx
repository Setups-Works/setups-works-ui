"use client";

import { useEffect, useRef, useState } from "react";
import type { Tint } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type Source = { title: string; /** An https address. */ url: string };

const TINTS: readonly Tint[] = ["violet", "blue", "green", "amber", "red", "pink", "slate"];
/** Every site keeps its own tint, so the same one is easy to spot again. */
const tintOf = (host: string) => TINTS[[...host].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) % TINTS.length];

function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function Mark({ host, className }: { host: string; className: string }) {
  return (
    <span aria-hidden className={cn(`at-${tintOf(host)} tint grid shrink-0 place-items-center rounded-pill font-semibold uppercase`, className)}>
      {host[0]}
    </span>
  );
}

/** One page as a round mark. Its card opens on hover, on focus and on a press. A press keeps it open. */
function SourceMark({ source, n }: { source: Source; n: number }) {
  const [open, setOpen] = useState(false);
  const kept = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const host = hostOf(source.url);
  const change = (next: boolean) => {
    clearTimeout(timer.current);
    if (!next) kept.current = false;
    setOpen(next);
  };
  // A finger has no hover: only the press counts there.
  const enter = (e: React.PointerEvent) => e.pointerType === "mouse" && change(true);
  const leave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || kept.current) return;
    timer.current = setTimeout(() => change(false), 140); // time to reach the card
  };
  return (
    <Popover open={open} onOpenChange={change}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`Source ${n}: ${source.title}, ${host}`}
          onPointerEnter={enter}
          onPointerLeave={leave}
          onClick={(e) => {
            e.preventDefault(); // hover has opened it already: a press keeps it, and does not close it
            const keep = !kept.current;
            change(keep);
            kept.current = keep;
          }}
          className="rounded-pill p-0.5 hover:bg-press"
        >
          <Mark host={host} className="size-7 text-[12.5px] pointer-coarse:size-9" />
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="start" collisionPadding={12} className="w-[min(280px,calc(100vw-24px))]" onOpenAutoFocus={(e) => !kept.current && e.preventDefault()} onCloseAutoFocus={(e) => e.preventDefault()} onPointerEnter={enter} onPointerLeave={leave}>
        <a href={source.url} target="_blank" rel="noopener noreferrer nofollow" className="flex flex-col gap-2 rounded-ctl p-2.5 hover:bg-hover">
          <span className="flex items-center gap-2 text-[12.5px] text-ink-3">
            <Mark host={host} className="size-5 text-[11px]" />
            <span className="min-w-0 flex-1 truncate">{host}</span>
            <span className="tabular-nums">{n}</span>
          </span>
          <span className="line-clamp-3 text-[14px] leading-snug font-medium">{source.title}</span>
          <span className="text-[13px] text-ink-2 underline underline-offset-2">Open page</span>
        </a>
      </PopoverContent>
    </Popover>
  );
}

/** The web pages behind an answer, numbered in the order the text cites them. */
export function Sources({ sources, className }: { sources: readonly Source[]; className?: string }) {
  if (!sources.length) return null;
  return (
    <section aria-label="Sources" className={cn("flex flex-wrap items-center gap-1", className)}>
      {sources.map((s, i) => (
        <SourceMark key={s.url} source={s} n={i + 1} />
      ))}
      <span className="ml-1.5 text-[13px] text-ink-3">
        {sources.length} {sources.length === 1 ? "source" : "sources"}
      </span>
    </section>
  );
}
