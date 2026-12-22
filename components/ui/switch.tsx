"use client";

import { Switch as S } from "radix-ui";
import { useFieldControl } from "@/components/ui/field";
import { cn } from "@/lib/utils";

/** Turns one setting on or off, straight away. In a form that needs Save, use a Checkbox. */
export function Switch({ className, size = "md", ...props }: React.ComponentProps<typeof S.Root> & { size?: "sm" | "md" }) {
  const wired = useFieldControl(props as { id?: string });
  return (
    <S.Root
      {...props}
      {...wired}
      className={cn(
        "inline-flex shrink-0 items-center rounded-pill bg-ink-4 p-0.5 transition-colors duration-[140ms] ease-sw data-[state=checked]:bg-ink disabled:opacity-50",
        size === "md" ? "h-5 w-9" : "h-4 w-7",
        className,
      )}
    >
      <S.Thumb
        className={cn(
          "block rounded-pill bg-paper transition-transform duration-[140ms] ease-sw",
          size === "md" ? "size-4 data-[state=checked]:translate-x-4" : "size-3 data-[state=checked]:translate-x-3",
        )}
      />
    </S.Root>
  );
}
