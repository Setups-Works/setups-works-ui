import { cn } from "@/lib/utils";

export type Tint = "blue" | "green" | "amber" | "red" | "violet" | "pink" | "slate";

export function Badge({ tint = "slate", className, children }: { tint?: Tint; className?: string; children: React.ReactNode }) {
  return <span className={cn(`at-${tint} tint inline-flex items-center gap-1 rounded-xs px-1.5 py-px text-[11.5px] font-medium`, className)}>{children}</span>;
}
