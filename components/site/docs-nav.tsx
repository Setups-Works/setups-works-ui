"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavSection } from "@/components/site/header";
import { cn } from "@/lib/utils";

export function DocsNav({ sections }: { sections: NavSection[] }) {
  const path = usePathname();
  return (
    <div className="flex flex-col gap-5">
      {sections.map((s) => (
        <div key={s.title}>
          <p className="px-2 pb-1 text-[12px] font-medium text-ink-3">{s.title}</p>
          <ul className="flex flex-col gap-0.5">
            {s.items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} aria-current={path === i.href ? "page" : undefined} className={cn("flex h-8 items-center rounded-tab px-2 text-[13.5px] text-ink-2 hover:bg-hover hover:text-ink pointer-coarse:h-10", path === i.href && "bg-press font-medium text-ink hover:bg-press")}>
                  {i.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
