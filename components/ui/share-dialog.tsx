"use client";

import { Check, Copy, Globe, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useCopy } from "@/hooks/use-copy";

type ShareDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Such as “Share note”. */
  title: string;
  /** What the link opens, such as “this note”. */
  noun: string;
  /** The public link, or null while it is private. */
  url: string | null;
  /** Turns the link on or off. */
  onToggle: (on: boolean) => void;
  /** What someone with the link will see. */
  detail?: string;
  pending?: boolean;
  error?: string;
};

/** Shares one thing with a link. Nothing is public until someone presses Create link, and Stop sharing is always one press away. */
export function ShareDialog({ open, onOpenChange, title, noun, url, onToggle, detail, pending, error }: ShareDialogProps) {
  const { copied, failed, copy } = useCopy();
  const Icon = url ? Globe : Lock;
  const problem = error ?? (failed ? "Couldn’t copy. Select the link and copy it yourself." : undefined);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        title={title}
        footer={
          <>
            {url && (
              <Button variant="ghost" loading={pending} onClick={() => onToggle(false)} className="sm:mr-auto">
                Stop sharing
              </Button>
            )}
            <DialogClose asChild>
              <Button variant="outline">Done</Button>
            </DialogClose>
            {!url && (
              <Button loading={pending} onClick={() => onToggle(true)}>
                Create link
              </Button>
            )}
          </>
        }
      >
        <div className="flex items-start gap-3 rounded-tile bg-side p-3 shadow-[inset_0_0_0_1px_var(--line)]">
          <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-ink-3" />
          <div role="status">
            <p className="text-[13.5px] font-medium">{url ? "Anyone with the link can view" : `Only you can see ${noun}`}</p>
            <p className="text-[13px] text-ink-3">{url ? (detail ?? "They don’t need an account.") : `Create a link to share ${noun}. Nothing else is shared.`}</p>
          </div>
        </div>
        {url && (
          <div className="flex gap-2">
            <Input readOnly value={url} aria-label="Public link" onFocus={(e) => e.currentTarget.select()} />
            <Button className="h-9" onClick={() => copy(url)}>
              {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
              <span aria-live="polite">{copied ? "Copied" : "Copy link"}</span>
            </Button>
          </div>
        )}
        {problem && (
          <p role="alert" className="text-[12.5px] text-critical">
            {problem}
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
