"use client";

import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type ModelGroup = {
  /** Who provides these models. */
  label: string;
  models: readonly {
    id: string;
    label: string;
    /** What it is good at, in a few words. */
    note?: string;
    /** Set when it can’t be used yet: the button that gets it ready, such as “Connect”. */
    setup?: string;
  }[];
};

type ModelPickerProps = {
  groups: readonly ModelGroup[];
  value: string;
  onValueChange: (id: string) => void;
  /** Called for a model that still needs setting up. */
  onSetup?: (id: string) => void;
  className?: string;
};

/** Chooses which AI model answers, grouped by provider. A model you haven’t connected yet says so and offers the way to. */
export function ModelPicker({ groups, value, onValueChange, onSetup, className }: ModelPickerProps) {
  const [open, setOpen] = useState(false);
  const current = groups.flatMap((g) => g.models).find((m) => m.id === value);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="ghost" className={className}>
          <span className="sr-only">Model: </span>
          {current?.label ?? "Choose a model"} <ChevronDown aria-hidden className="size-3.5" />
        </Button>
      </PopoverTrigger>
      <PopoverContent align="start" collisionPadding={12} className="max-h-[min(440px,var(--radix-popover-content-available-height))] w-[min(340px,calc(100vw-24px))] overflow-y-auto">
        {groups.map((g) => (
          <section key={g.label} aria-label={g.label} className="pb-1.5 last:pb-0">
            <h3 className="px-2.5 pt-1.5 pb-1 text-[12px] text-ink-3">{g.label}</h3>
            <ul>
              {g.models.map((m) => (
                <li key={m.id} className="flex items-center gap-2 rounded-ctl pr-2 hover:bg-hover">
                  <button
                    type="button"
                    aria-pressed={m.id === value}
                    disabled={!!m.setup}
                    onClick={() => {
                      onValueChange(m.id);
                      setOpen(false);
                    }}
                    className="flex min-h-11 min-w-0 flex-1 items-center gap-2 rounded-ctl px-2.5 py-1.5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className={cn("block truncate text-[13.5px]", m.setup ? "text-ink-2" : "font-medium")}>{m.label}</span>
                      {m.note && <span className="block truncate text-[12.5px] text-ink-3">{m.note}</span>}
                    </span>
                    {m.id === value && <Check aria-hidden className="size-4 shrink-0" />}
                  </button>
                  {m.setup && (
                    <Button
                      size="sm"
                      variant="outline"
                      aria-label={`${m.setup} ${m.label}`}
                      onClick={() => {
                        setOpen(false);
                        onSetup?.(m.id);
                      }}
                    >
                      {m.setup}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </PopoverContent>
    </Popover>
  );
}
