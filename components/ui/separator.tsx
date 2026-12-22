"use client";

import { Separator as S } from "radix-ui";
import { cn } from "@/lib/utils";

/** A hairline between groups. Decorative unless you pass `decorative={false}`. */
export function Separator({ className, orientation = "horizontal", decorative = true, ...props }: React.ComponentProps<typeof S.Root>) {
  return <S.Root decorative={decorative} orientation={orientation} className={cn("shrink-0 bg-line", orientation === "horizontal" ? "h-px w-full" : "w-px self-stretch", className)} {...props} />;
}
