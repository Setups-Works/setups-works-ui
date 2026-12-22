import { Pencil } from "lucide-react";
import Link from "next/link";

/** Opens an example in the playground. It sits beside a tab strip. */
export function PlaygroundLink({ name }: { name: string }) {
  return (
    <Link href={`/playground?example=${name}`} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-t-tab px-3 text-[13px] text-ink-2 hover:bg-hover hover:text-ink">
      <Pencil aria-hidden className="size-3.5" /> Edit <span className="sr-only">in the playground</span>
    </Link>
  );
}
