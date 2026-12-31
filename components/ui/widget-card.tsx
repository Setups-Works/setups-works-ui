"use client";

import { Check } from "lucide-react";
import type { Tint } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type WidgetLine = {
  id: string;
  title: string;
  /** Small text under it: “4 pm”, “Overdue”. */
  detail?: string;
  /** Paints the detail in the critical colour. Say “overdue” in it too. */
  late?: boolean;
  /** One large figure, such as a countdown. */
  big?: boolean;
  href?: string;
  /** Set for something that can be ticked. */
  done?: boolean;
};
export type WidgetBlock = { id: string; heading?: string; lines?: readonly WidgetLine[]; /** Said when there are no lines. */ empty?: string; buttons?: readonly { label: string; href: string }[] };
export type WidgetSize = "small" | "medium" | "large";

/** A large one is two medium ones and the 16 px gap between them, so they line up on a board. */
const HEIGHT = { small: 155, medium: 155, large: 326 } as const;
const GAP = 6;
const HEAD = 22;
const PAD = 15;

const lineHeight = (l: WidgetLine) => (l.big ? 34 : 20) + (l.detail ? 16 : 0);

/** Keeps the lines that fit whole, and counts the rest. */
function fit(blocks: readonly WidgetBlock[], size: WidgetSize): { blocks: WidgetBlock[]; more: number } {
  let room = HEIGHT[size] - 2 * PAD - HEAD;
  let more = 0;
  const kept: WidgetBlock[] = [];
  for (const b of blocks) {
    const lines = b.lines ?? [];
    const fixed = (b.heading ? 16 + GAP : 0) + (b.buttons?.length ? 36 + GAP : 0) + (!lines.length && b.empty ? 20 + GAP : 0);
    const first = lines[0] ? lineHeight(lines[0]) + GAP : 0;
    if (fixed + first > room) {
      more += lines.length;
      room = 0; // nothing after it either, so the order never changes
      continue;
    }
    room -= fixed;
    const shown: WidgetLine[] = [];
    for (const l of lines) {
      if (more || lineHeight(l) + GAP > room) more += 1;
      else {
        shown.push(l);
        room -= lineHeight(l) + GAP;
      }
    }
    kept.push({ ...b, lines: shown });
  }
  return { blocks: kept, more };
}

type WidgetCardProps = {
  title: string;
  tint?: Tint;
  size?: WidgetSize;
  blocks: readonly WidgetBlock[];
  onDoneChange?: (id: string, done: boolean) => void;
  /** Top right, usually a “⋯” menu. */
  menu?: React.ReactNode;
  className?: string;
};

/** A small live view of a few things, at the size of a phone’s home-screen widget. It shows only whole lines and says how many are left. */
export function WidgetCard({ title, tint = "slate", size = "medium", blocks, onDoneChange, menu, className }: WidgetCardProps) {
  const face = fit(blocks, size);
  return (
    <section aria-label={`Widget: ${title}`} style={{ height: HEIGHT[size], padding: PAD }} className={cn(`at-${tint} flex w-full flex-col gap-1.5 overflow-hidden rounded-dlg bg-(--ab) text-ink shadow-[inset_0_0_0_1px_var(--abl)]`, size === "small" ? "max-w-[155px]" : "max-w-[400px]", className)}>
      <header className="flex h-[22px] shrink-0 items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-[14.5px] font-semibold">{title}</h3>
        {face.more > 0 && (
          <span className="text-[12px] text-ink-2 tabular-nums">
            +{face.more}
            <span className="sr-only"> more</span>
          </span>
        )}
        {menu}
      </header>
      {face.blocks.map((b) => (
        <div key={b.id} className="grid gap-1.5">
          {b.heading && <p className="h-4 truncate text-[12px] leading-4 font-medium text-ink-2">{b.heading}</p>}
          {!b.lines?.length && b.empty && <p className="truncate text-[14px] leading-5 text-ink-2">{b.empty}</p>}
          {!!b.buttons?.length && (
            <p className="flex h-9 gap-1.5">
              {b.buttons.map((x) => (
                <a key={x.label} href={x.href} className="grid min-w-0 flex-1 place-items-center truncate rounded-ctl bg-raised px-1 text-[13px] shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover">
                  {x.label}
                </a>
              ))}
            </p>
          )}
          {!!b.lines?.length && (
            <ul className="grid gap-1.5">
              {b.lines.map((l) => {
                const Words = l.href ? "a" : "span";
                return (
                  <li key={l.id} className="flex items-start gap-2">
                    {l.done !== undefined && (
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={l.done}
                        aria-label={l.title}
                        disabled={!onDoneChange}
                        onClick={() => onDoneChange?.(l.id, !l.done)}
                        className={cn("relative mt-px grid size-[18px] shrink-0 place-items-center rounded-pill shadow-[inset_0_0_0_1.5px_var(--ink-2)] after:absolute after:-inset-2", l.done && "bg-ink text-paper shadow-none")}
                      >
                        {l.done && <Check aria-hidden className="size-3" strokeWidth={3} />}
                      </button>
                    )}
                    <Words {...(l.href && { href: l.href })} className={cn("min-w-0 flex-1", l.href && "rounded-xs hover:underline hover:underline-offset-2")}>
                      <span className={cn("block truncate", l.big ? "font-display text-[28px] leading-[34px] font-semibold tracking-[-0.02em] tabular-nums" : "text-[14px] leading-5", l.done && "text-ink-2 line-through")}>{l.title}</span>
                      {l.detail && <span className={cn("block truncate text-[12px] leading-4", l.late && !l.done ? "text-critical" : "text-ink-2")}>{l.detail}</span>}
                    </Words>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      ))}
    </section>
  );
}
