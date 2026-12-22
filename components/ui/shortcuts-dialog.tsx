"use client";

import { Fragment } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";

export type ShortcutGroup = {
  title: string;
  /** Keys pressed together or in turn. “then”, “to” and “+” between keys are set as plain words. */
  items: readonly { label: string; keys: readonly string[] }[];
};

const JOIN = new Set(["then", "to", "+", "or"]);

/** Every shortcut on one sheet. Open it with “?”. */
export function ShortcutsDialog({ open, onOpenChange, groups, description }: { open: boolean; onOpenChange: (open: boolean) => void; groups: readonly ShortcutGroup[]; description?: React.ReactNode }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title="Keyboard shortcuts" description={description} className="sm:max-w-[680px]">
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {groups.map((g) => (
            <section key={g.title}>
              <h3 className="mb-1 text-[12.5px] font-medium text-ink-3">{g.title}</h3>
              <dl className="divide-y divide-line">
                {g.items.map((s) => (
                  <div key={s.label} className="flex min-h-9 items-center justify-between gap-4 text-[13.5px]">
                    <dt>{s.label}</dt>
                    <dd className="flex shrink-0 items-center gap-1">
                      {s.keys.map((k, i) => (
                        <Fragment key={i}>{JOIN.has(k) ? <span className="text-[11.5px] text-ink-3">{k}</span> : <Kbd>{k}</Kbd>}</Fragment>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
