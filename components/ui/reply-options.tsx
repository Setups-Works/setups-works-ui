"use client";

import { Check, Globe, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { radioKeys } from "@/lib/radio-keys";
import { cn } from "@/lib/utils";

export type ReplyMode = {
  value: string;
  label: string;
  /** What it is for, in a few words. */
  note: string;
  icon: React.ReactNode;
  /** This one always searches the web, so the switch is on and locked. */
  needsWeb?: boolean;
};

type ReplyOptionsProps = {
  /** The first is the everyday one: the button stays quiet while it is chosen. */
  modes: readonly ReplyMode[];
  value: string;
  onValueChange: (value: string) => void;
  /** Leave out when this model can’t search. */
  web?: boolean;
  onWebChange?: (on: boolean) => void;
  className?: string;
};

/** How the next answer is made: quick, thought through or researched, and whether it may search the web. */
export function ReplyOptions({ modes, value, onValueChange, web, onWebChange, className }: ReplyOptionsProps) {
  const chosen = modes.find((m) => m.value === value) ?? modes[0]!;
  const special = chosen !== modes[0];
  const searching = !!web || !!chosen.needsWeb;
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" aria-label={`How to answer: ${chosen.label}${web === undefined ? "" : `, web search ${searching ? "on" : "off"}`}`} title="How to answer" className={cn("px-2 [&_svg]:size-4", special && "bg-hover px-2.5 text-ink", className)}>
          {special ? chosen.icon : searching ? <Globe aria-hidden /> : <SlidersHorizontal aria-hidden />}
          {special && <span className="max-sm:hidden">{chosen.label}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent side="top" align="start" collisionPadding={12} className="w-[min(320px,calc(100vw-24px))]">
        <div role="radiogroup" aria-label="How much work to put in" onKeyDown={radioKeys}>
          {modes.map((m) => (
            <button key={m.value} type="button" role="radio" aria-checked={m === chosen} tabIndex={m === chosen ? 0 : -1} onClick={() => onValueChange(m.value)} className="flex w-full items-center gap-3 rounded-ctl px-2.5 py-2 text-left hover:bg-hover">
              <span aria-hidden className="shrink-0 text-ink-2 [&_svg]:size-4">
                {m.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-medium">{m.label}</span>
                <span className="block text-[12.5px] text-ink-3">{m.note}</span>
              </span>
              {m === chosen && <Check aria-hidden className="size-4 shrink-0" />}
            </button>
          ))}
        </div>
        {web !== undefined && (
          <label className="mt-1.5 flex items-center gap-3 border-t border-line px-2.5 pt-3 pb-1.5">
            <Globe aria-hidden className="size-4 shrink-0 text-ink-2" />
            <span className="min-w-0 flex-1">
              <span className="block font-medium">Search the web</span>
              <span className="block text-[12.5px] text-ink-3">{chosen.needsWeb ? `${chosen.label} always uses the web` : "When an answer needs it, with its sources"}</span>
            </span>
            <Switch checked={searching} disabled={chosen.needsWeb} onCheckedChange={onWebChange} aria-label="Search the web" />
          </label>
        )}
      </PopoverContent>
    </Popover>
  );
}
