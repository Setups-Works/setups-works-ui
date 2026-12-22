"use client";

import { Avatar as A } from "radix-ui";
import { cn } from "@/lib/utils";

const SIZE = { sm: "size-6 text-[11px]", md: "size-8 text-[12.5px]", lg: "size-10 text-[14px]" } as const;

/** Up to two initials: "Asha Raman" becomes "AR". */
export function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  return ((words[0]?.[0] ?? "") + (words.length > 1 ? (words.at(-1)?.[0] ?? "") : "")).toUpperCase();
}

/** A person's picture, or their initials when there is none. `name` is read by screen readers. */
export function Avatar({ name, src, size = "md", className }: { name: string; src?: string; size?: keyof typeof SIZE; className?: string }) {
  return (
    <A.Root role="img" aria-label={name} className={cn("inline-flex shrink-0 overflow-hidden rounded-pill bg-sunken font-medium text-ink-2 select-none", SIZE[size], className)}>
      {src && <A.Image src={src} alt="" className="size-full object-cover" />}
      <A.Fallback aria-hidden className="grid size-full place-items-center">
        {initials(name)}
      </A.Fallback>
    </A.Root>
  );
}

/** Overlapping avatars. People past `max` become a "+3". */
export function AvatarGroup({ people, max = 4, size = "md", className }: { people: readonly { name: string; src?: string }[]; max?: number; size?: keyof typeof SIZE; className?: string }) {
  const extra = people.length - max;
  return (
    <div className={cn("flex -space-x-2", className)}>
      {people.slice(0, max).map((p) => (
        <Avatar key={p.name} {...p} size={size} className="ring-2 ring-raised" />
      ))}
      {extra > 0 && (
        <span role="img" aria-label={`${extra} more`} className={cn("grid shrink-0 place-items-center rounded-pill bg-sunken font-medium text-ink-2 ring-2 ring-raised", SIZE[size])}>
          +{extra}
        </span>
      )}
    </div>
  );
}
