"use client";

import { Check, Plug, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export type ConnectorApp = { id: string; label: string; icon?: React.ReactNode; connected: boolean };
export type ConnectorService = {
  id: string;
  label: string;
  /** What signing in gives: “One sign-in adds all three”. */
  note: string;
  icon?: React.ReactNode;
  apps: readonly ConnectorApp[];
  /** A sign-in is opening. */
  pending?: boolean;
};

type ConnectorsMenuProps = {
  services: readonly ConnectorService[];
  /** Ids of the apps this message may use. */
  picked: readonly string[];
  onPickedChange: (ids: string[]) => void;
  /** Sign in to a whole service, or to one of its apps. */
  onConnect: (serviceId: string, appId?: string) => void;
  manageHref?: string;
  error?: string;
  className?: string;
};

/** The apps a chat can use. Tick a connected one for this message, or connect another without leaving. */
export function ConnectorsMenu({ services, picked, onPickedChange, onConnect, manageHref, error, className }: ConnectorsMenuProps) {
  const names = services.flatMap((s) => s.apps).filter((a) => picked.includes(a.id)).map((a) => a.label);
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" size={names.length ? "md" : "icon"} aria-label={`Connected apps${names.length ? `: ${names.join(", ")} in this message` : ""}`} title="Connected apps" className={cn(names.length > 0 && "bg-hover text-ink", className)}>
          <Plug aria-hidden className="size-4" />
          {names.length > 0 && <span className="tabular-nums">{names.length}</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent side="top" align="start" collisionPadding={12} className="max-h-[min(460px,var(--radix-popover-content-available-height))] w-[min(330px,calc(100vw-24px))] overflow-y-auto">
        {error && (
          <p role="alert" className="px-2.5 py-2 text-[13px] text-critical">
            {error}
          </p>
        )}
        {services.map((s) => {
          const on = s.apps.some((a) => a.connected);
          return (
            <section key={s.id} aria-label={s.label} className="border-b border-line pb-2 last:border-0">
              <div className="flex items-center gap-3 px-2.5 py-2">
                {s.icon && (
                  <span aria-hidden className="shrink-0 text-ink-2 [&_svg]:size-5">
                    {s.icon}
                  </span>
                )}
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{s.label}</span>
                  <span className="block text-[12.5px] text-ink-3">{on ? "Tick an app to use it in this message" : s.note}</span>
                </span>
                {!on && (
                  <Button variant="outline" size="sm" loading={s.pending} aria-label={`Connect ${s.label}`} onClick={() => onConnect(s.id)}>
                    Connect
                  </Button>
                )}
              </div>
              <ul aria-label={`${s.label} apps`} className="flex flex-wrap gap-1.5 px-2.5">
                {s.apps.map((a) => {
                  const chosen = a.connected && picked.includes(a.id);
                  return (
                    <li key={a.id}>
                      <button
                        type="button"
                        {...(a.connected ? { role: "checkbox", "aria-checked": chosen, "aria-label": a.label } : { "aria-label": `Add ${a.label}`, disabled: s.pending })}
                        onClick={() => (a.connected ? onPickedChange(chosen ? picked.filter((p) => p !== a.id) : [...picked, a.id]) : onConnect(s.id, a.id))}
                        className={cn("inline-flex h-8 items-center gap-1.5 rounded-pill px-2.5 text-[13px] shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover disabled:opacity-50 pointer-coarse:h-10 [&_svg]:size-3.5", chosen && "bg-hover shadow-[inset_0_0_0_1.5px_var(--ink)]", !a.connected && "text-ink-3")}
                      >
                        {a.icon}
                        {a.label}
                        {chosen ? <Check aria-hidden /> : !a.connected && <Plus aria-hidden />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
        {manageHref && (
          <a href={manageHref} className="mt-1 block rounded-ctl px-2.5 py-2 text-[13px] text-ink-2 hover:bg-hover">
            Manage apps in Settings
          </a>
        )}
      </PopoverContent>
    </Popover>
  );
}
