"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Kbd } from "@/components/ui/kbd";

type SearchInputProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  /** Accessible name, e.g. "Search medicines". " (press /)" is added when the hot key is on. */
  label: string;
  /** "/" anywhere on the page (outside a text field) focuses the box. Default on; one per page. */
  slashToFocus?: boolean;
  className?: string;
};

/** Search box with the "/" hot key and Esc to clear. The caller debounces and decides when to query. */
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput(
  { value, onChange, placeholder, label, slashToFocus = true, className, ...rest },
  ref,
) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useEffect(() => {
    if (!slashToFocus) return;
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable]");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        inner.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slashToFocus]);
  return (
    <div className={cn("relative flex items-center sm:w-[360px]", className)}>
      <Search aria-hidden className="size-4 shrink-0 pointer-events-none absolute left-3 text-ink-3" />
      <Input
        ref={inner}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape" && value) {
            e.stopPropagation();
            onChange("");
          }
        }}
        placeholder={placeholder}
        aria-label={slashToFocus ? `${label} (press /)` : label}
        className="pr-9 pl-9"
      />
      {slashToFocus && <Kbd className="pointer-events-none absolute right-2 hidden sm:inline-flex">/</Kbd>}
    </div>
  );
});
