import { cn } from "@/lib/utils";

/** Flat card: raised surface, hairline inset ring, 12 px corners, no shadow. */
export function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-card bg-raised p-5 shadow-[inset_0_0_0_1px_var(--line)] sm:p-[22px]", className)} {...props} />;
}
