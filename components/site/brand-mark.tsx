import { mark } from "@/lib/brand";
import { cn } from "@/lib/utils";

/** The Setups Works UI mark. Always blue, whatever accent the reader picks. The name beside it is what gets read out. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox={`0 0 ${mark.size} ${mark.size}`} className={cn("size-7 shrink-0 text-brand-mark", className)} fill="currentColor">
      <path d={mark.top} />
      <path d={mark.bottom} />
    </svg>
  );
}
