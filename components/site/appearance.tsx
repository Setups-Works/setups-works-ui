"use client";

import { Check, Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ACCENTS, SCHEMES, setTheme, useTheme, type Scheme } from "@/lib/theme-store";

const name = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/** Scheme and accent, the two things a person may change about the look. */
export function Appearance() {
  const { scheme, accent } = useTheme();
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Appearance">
          <Palette aria-hidden className="size-4" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-4">
        <p className="mb-2 text-[12.5px] font-medium">Scheme</p>
        <Segmented aria-label="Scheme" value={scheme} onValueChange={(v) => setTheme("scheme", v as Scheme)} options={SCHEMES.map((v) => ({ value: v, label: name(v) }))} className="w-full [&>button]:flex-1 [&>button]:px-1" />
        <p className="mt-4 mb-2 text-[12.5px] font-medium">Accent</p>
        <div className="flex justify-between">
          {ACCENTS.map((a) => (
            <button key={a} type="button" title={name(a)} aria-label={`${name(a)} accent`} aria-pressed={a === accent} data-swatch={a} onClick={() => setTheme("accent", a)} className="grid size-8 place-items-center rounded-pill text-paper">
              <span className="grid size-6 place-items-center rounded-pill bg-(--swatch)">{a === accent && <Check aria-hidden className="size-3.5" strokeWidth={3} />}</span>
            </button>
          ))}
        </div>
        <p className="mt-3 text-[12px] text-ink-3">The accent marks links, progress and selection. Main buttons stay ink.</p>
      </PopoverContent>
    </Popover>
  );
}
