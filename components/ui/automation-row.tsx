"use client";

import { Clock, Ellipsis } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { Switch } from "@/components/ui/switch";

export type AutomationRun = {
  id: string;
  /** “Today, 8 am”. */
  when: string;
  /** The first words of the result, or what went wrong. */
  summary: string;
  failed?: boolean;
  href?: string;
};

type AutomationRowProps = {
  title: string;
  /** When it runs and what comes next: “Every weekday at 8 am · Next: tomorrow”. */
  when: string;
  /** What it looks at, so people know what is read: “To-dos, Calendar”. */
  reads?: string;
  icon?: React.ReactNode;
  enabled: boolean;
  onEnabledChange: (on: boolean) => void;
  running?: boolean;
  onRun: () => void;
  /** Newest first. The first one shows in the row, all of them under History. */
  runs?: readonly AutomationRun[];
  /** Why it stopped by itself. Replaces the last result. */
  problem?: string;
  onEdit: () => void;
  onDelete: () => void;
  className?: string;
};

/** Something the app does by itself: on or off, when it comes next, and what it last did. Use inside a <ul>. */
export function AutomationRow({ title, when, reads, icon, enabled, onEnabledChange, running, onRun, runs = [], problem, onEdit, onDelete, className }: AutomationRowProps) {
  const [history, setHistory] = useState(false);
  const last = runs[0];
  return (
    <li className={className}>
      <div className="flex items-start gap-3 px-4 py-3.5 max-sm:flex-wrap">
        <span aria-hidden className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-ctl bg-hover text-ink-2 [&_svg]:size-4">
          {icon ?? <Clock />}
        </span>
        {/* the full width on a phone, so the controls go under the words */}
        <div className="min-w-0 flex-1 max-sm:basis-[calc(100%-44px)]">
          <p className="text-[14.5px] font-semibold [overflow-wrap:anywhere]">{title}</p>
          <p className="mt-0.5 text-[13.5px] text-ink-2 [overflow-wrap:anywhere]">{when}</p>
          {reads && <p className="mt-0.5 text-[12.5px] text-ink-3">Reads: {reads}</p>}
          {problem ? (
            <p className="mt-1.5 text-[13px] text-critical">{problem}</p>
          ) : (
            last && (
              <p className="mt-1.5 text-[13px] text-ink-2">
                <span className="line-clamp-2 [overflow-wrap:anywhere]">
                  {last.failed && "Didn’t finish. "}
                  {last.summary}
                </span>
                {last.href && (
                  <a href={last.href} className="mt-1 inline-block text-ink underline underline-offset-2">
                    Open the result
                  </a>
                )}
              </p>
            )
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2 max-sm:ml-11">
          <Button variant="outline" size="sm" loading={running} onClick={onRun} className="pointer-coarse:h-9">
            {running ? "Running…" : "Run now"}
          </Button>
          <Switch checked={enabled} onCheckedChange={onEnabledChange} aria-label={title} />
          <Menu>
            <MenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={`More for ${title}`}>
                <Ellipsis aria-hidden className="size-4" />
              </Button>
            </MenuTrigger>
            <MenuContent>
              <MenuItem onSelect={onEdit}>Change</MenuItem>
              <MenuItem onSelect={() => setHistory(!history)}>{history ? "Hide history" : "History"}</MenuItem>
              <MenuSeparator />
              <MenuItem tone="critical" onSelect={onDelete}>
                Delete
              </MenuItem>
            </MenuContent>
          </Menu>
        </div>
      </div>
      {history &&
        (runs.length ? (
          <ul aria-label={`History of ${title}`} className="max-h-72 overflow-y-auto border-t border-line px-4 py-2">
            {runs.map((r) => (
              <li key={r.id} className="flex items-baseline gap-3 py-1.5 text-[13px]">
                <span className="w-32 shrink-0 text-ink-3 max-sm:w-24">{r.when}</span>
                <span className="line-clamp-2 min-w-0 flex-1 text-ink-2 [overflow-wrap:anywhere]">
                  {r.failed && <b className="font-medium text-ink">Didn’t finish. </b>}
                  {r.summary}
                </span>
                {r.href && (
                  <a href={r.href} aria-label={`Open the result from ${r.when}`} className="shrink-0 underline underline-offset-2">
                    Open
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="px-4 pb-3.5 text-[13px] text-ink-3">It hasn’t run yet.</p>
        ))}
    </li>
  );
}
