"use client";

import { ArrowLeft, ArrowRight, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useDismissed } from "@/hooks/use-dismissed";
import { cn } from "@/lib/utils";

export type NewThing = {
  title: string;
  body: string;
  /** A picture or a small live example of it. */
  art: React.ReactNode;
  action: { label: string; href: string };
};

/** What changed in this release: one quiet line that opens into a few slides. Closing it hides it until the id changes. */
export function WhatsNew({ id, slides, allHref, className }: { /** The release, such as “v10.1”. */ id: string; slides: readonly NewThing[]; /** The full list of changes. */ allHref?: string; className?: string }) {
  const [dismissed, dismiss] = useDismissed(`whats-new:${id}`);
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const slide = slides[at];
  if (dismissed || !slide) return null;

  const close = (
    <Button variant="ghost" size="icon" aria-label="Close what’s new" onClick={dismiss}>
      <X aria-hidden className="size-4" />
    </Button>
  );

  if (!open)
    return (
      <section aria-label="What’s new" className={cn("flex w-full items-center gap-1 rounded-ctl bg-hover pr-1.5", className)}>
        <button type="button" aria-expanded={false} onClick={() => setOpen(true)} className="flex min-h-11 min-w-0 flex-1 items-center gap-2.5 rounded-ctl px-3 text-left text-[13.5px] text-ink-2 hover:text-ink">
          <Sparkles aria-hidden className="size-3.5 shrink-0" />
          <span className="min-w-0 flex-1 truncate">
            <b className="font-medium text-ink">What’s new:</b> {slide.title}
            {slides.length > 1 && `, and ${slides.length - 1} more`}
          </span>
          <span className="shrink-0 font-medium text-ink max-sm:sr-only">Take a look</span>
        </button>
        {close}
      </section>
    );

  return (
    <section aria-label="What’s new" className={cn("relative grid w-full overflow-hidden rounded-card bg-raised shadow-[inset_0_0_0_1px_var(--line)] md:grid-cols-2", className)}>
      <div className="m-px grid min-h-[232px] place-items-center rounded-t-card bg-side p-5 md:rounded-l-card md:rounded-tr-none">{slide.art}</div>
      <div className="flex min-w-0 flex-col p-5">
        <p className="pr-9 text-[12.5px] text-ink-3">What’s new</p>
        <div aria-live="polite" className="mt-1.5 min-h-[104px]">
          <h2 className="font-display text-[21px] leading-tight font-semibold tracking-[-0.02em] text-balance">{slide.title}</h2>
          <p className="mt-2 text-[14px] leading-relaxed text-ink-2">{slide.body}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-3">
          <Button asChild>
            <a href={slide.action.href}>{slide.action.label}</a>
          </Button>
          {allHref && (
            <Button variant="link" asChild>
              <a href={allHref}>Everything new</a>
            </Button>
          )}
          {slides.length > 1 && (
            <span className="ml-auto flex items-center gap-1">
              <Button variant="ghost" size="icon" aria-label="Previous" onClick={() => setAt((at + slides.length - 1) % slides.length)}>
                <ArrowLeft aria-hidden className="size-4" />
              </Button>
              <span className="text-[12.5px] text-ink-3 tabular-nums">
                {at + 1} of {slides.length}
              </span>
              <Button variant="ghost" size="icon" aria-label="Next" onClick={() => setAt((at + 1) % slides.length)}>
                <ArrowRight aria-hidden className="size-4" />
              </Button>
            </span>
          )}
        </div>
      </div>
      <div className="absolute top-2 right-2">{close}</div>
    </section>
  );
}
