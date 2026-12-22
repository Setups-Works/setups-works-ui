"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

type ConfirmOptions = { title: string; description: React.ReactNode; confirmLabel?: string; tone?: "default" | "destructive" };

/**
 * A promise in place of window.confirm. Render `{dialog}` once, then:
 * `if (!(await ask({ title, description }))) return;`
 */
export function useConfirm() {
  const [pending, setPending] = useState<(ConfirmOptions & { resolve: (ok: boolean) => void }) | null>(null);
  const ask = useCallback((options: ConfirmOptions) => new Promise<boolean>((resolve) => setPending({ ...options, resolve })), []);
  const settle = (ok: boolean) => {
    pending?.resolve(ok);
    setPending(null);
  };
  const dialog = pending ? (
    <ConfirmDialog
      open
      onOpenChange={(open) => !open && settle(false)}
      title={pending.title}
      description={pending.description}
      confirmLabel={pending.confirmLabel ?? "Confirm"}
      tone={pending.tone}
      onConfirm={() => settle(true)}
    />
  ) : null;
  return { ask, dialog };
}

type PromptOptions = {
  title: string;
  description?: React.ReactNode;
  label: string;
  placeholder?: string;
  initial?: string;
  confirmLabel?: string;
  /** Return a message to keep the dialog open, or null when the value is fine. */
  validate?: (value: string) => string | null;
};

/** A promise in place of window.prompt: the trimmed text, or null when the person cancels. */
export function usePrompt() {
  const [pending, setPending] = useState<(PromptOptions & { resolve: (value: string | null) => void }) | null>(null);
  const prompt = useCallback((options: PromptOptions) => new Promise<string | null>((resolve) => setPending({ ...options, resolve })), []);
  const settle = (value: string | null) => {
    pending?.resolve(value);
    setPending(null);
  };
  const dialog = pending ? <PromptDialog {...pending} onSettle={settle} /> : null;
  return { prompt, dialog };
}

function PromptDialog({ title, description, label, placeholder, initial = "", confirmLabel = "Save", validate, onSettle }: PromptOptions & { onSettle: (value: string | null) => void }) {
  const [value, setValue] = useState(initial);
  const [error, setError] = useState<string>();
  return (
    <Dialog open onOpenChange={(open) => !open && onSettle(null)}>
      <DialogContent title={title} description={description} hideClose>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const text = value.trim();
            const problem = validate?.(text) ?? (text ? null : `Enter a ${label.toLowerCase()}.`);
            if (problem) return setError(problem);
            onSettle(text);
          }}
        >
          <Field label={label} error={error}>
            <Input
              autoFocus
              value={value}
              placeholder={placeholder}
              onChange={(e) => {
                setValue(e.target.value);
                setError(undefined);
              }}
            />
          </Field>
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">{confirmLabel}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
