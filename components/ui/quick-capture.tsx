"use client";

import { ArrowUp } from "lucide-react";
import { useId, useState } from "react";
import { radioKeys } from "@/lib/radio-keys";
import { cn } from "@/lib/utils";

export type CaptureMode<M extends string = string> = {
  value: M;
  label: string;
  icon: React.ReactNode;
  placeholder: string;
  /** What the round button does, for screen readers: “Add to-do”. */
  submitLabel: string;
  maxLength?: number;
};

type QuickCaptureProps<M extends string> = {
  modes: readonly CaptureMode<M>[];
  mode: M;
  onModeChange: (mode: M) => void;
  /** Return a short line to say what happened, such as “Added to today.” */
  onSubmit: (text: string, mode: M) => string | void;
  disabled?: boolean;
  className?: string;
  ref?: React.Ref<HTMLInputElement>;
};

/** One bar for everything a person might jot down. A switch says what it becomes, and each kind keeps its own unsent text. */
export function QuickCapture<M extends string>({ modes, mode, onModeChange, onSubmit, disabled, className, ref }: QuickCaptureProps<M>) {
  const id = useId();
  const [drafts, setDrafts] = useState<Partial<Record<M, string>>>({});
  const [status, setStatus] = useState("");
  const current = modes.find((m) => m.value === mode) ?? modes[0]!;
  const text = drafts[mode] ?? "";
  const write = (value: string) => setDrafts((d) => ({ ...d, [mode]: value }));

  return (
    <div className={cn("w-full", className)}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!text.trim() || disabled) return;
          write("");
          setStatus(onSubmit(text.trim(), mode) ?? "");
        }}
        className="flex h-13 items-center gap-1.5 rounded-card bg-raised px-2 shadow-[inset_0_0_0_1px_var(--line-2)] transition-shadow duration-[140ms] focus-within:shadow-[inset_0_0_0_1px_var(--line-3)]"
      >
        <div role="radiogroup" aria-label="Add as" onKeyDown={radioKeys} className="flex shrink-0 gap-0.5 rounded-ctl bg-sunken p-[3px]">
          {modes.map((m) => (
            <button
              key={m.value}
              type="button"
              role="radio"
              aria-checked={m.value === mode}
              aria-label={m.label}
              tabIndex={m.value === mode ? 0 : -1}
              onClick={() => {
                onModeChange(m.value);
                setStatus("");
              }}
              className="inline-flex h-8 items-center justify-center gap-1.5 rounded-tab px-2.5 text-[13px] text-ink-3 transition-colors duration-[140ms] hover:text-ink aria-checked:bg-raised aria-checked:font-medium aria-checked:text-ink aria-checked:shadow-[0_0_0_1px_var(--line)] max-sm:w-8 max-sm:px-0 [&_svg]:size-3.5"
            >
              {m.icon}
              {/* icons only on a phone, so the words being typed keep their room */}
              <span className="max-sm:hidden">{m.label}</span>
            </button>
          ))}
        </div>
        <label htmlFor={id} className="sr-only">
          {current.placeholder}
        </label>
        <input
          id={id}
          ref={ref}
          value={text}
          onChange={(e) => {
            write(e.target.value);
            if (status) setStatus("");
          }}
          placeholder={current.placeholder}
          maxLength={current.maxLength ?? 300}
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent px-2 text-[14.5px] outline-none placeholder:text-ink-4 pointer-coarse:text-[16px]"
        />
        <button type="submit" aria-label={current.submitLabel} disabled={!text.trim() || disabled} className="grid size-9 shrink-0 place-items-center rounded-ctl bg-ink text-paper transition-opacity duration-[140ms] disabled:opacity-35">
          <ArrowUp aria-hidden className="size-4" />
        </button>
      </form>
      <p role="status" className="mt-1.5 px-1 text-[12.5px] text-ink-3 empty:mt-0">
        {status}
      </p>
    </div>
  );
}
