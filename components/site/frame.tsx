"use client";

import { ExternalLink } from "lucide-react";
import { useState } from "react";
import { Segmented } from "@/components/ui/choice";

const WIDTHS = { desktop: "100%", tablet: "768px", phone: "375px" };

/** A whole screen in its own window, at the width you choose. */
export function Frame({ name, title, height }: { name: string; title: string; height: number }) {
  const [size, setSize] = useState<keyof typeof WIDTHS>("desktop");
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <Segmented
          aria-label="Preview width"
          value={size}
          onValueChange={(v) => setSize(v as keyof typeof WIDTHS)}
          options={[
            { value: "desktop", label: "Desktop" },
            { value: "tablet", label: "Tablet" },
            { value: "phone", label: "Phone" },
          ]}
        />
        <a href={`/view/${name}`} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center gap-1.5 rounded-ctl px-2.5 text-[13px] text-ink-2 hover:bg-hover hover:text-ink">
          Full screen <ExternalLink aria-hidden className="size-3.5" />
        </a>
      </div>
      <div className="overflow-hidden rounded-card bg-side p-px shadow-[inset_0_0_0_1px_var(--line)]">
        <iframe src={`/view/${name}`} title={title} loading="lazy" style={{ width: WIDTHS[size], height }} className="mx-auto block max-w-full rounded-card bg-paper" />
      </div>
    </div>
  );
}
