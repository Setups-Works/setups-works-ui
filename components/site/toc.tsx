"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/** "On this page", read from the headings that are really there. */
export function Toc() {
  const path = usePathname();
  const [heads, setHeads] = useState<{ id: string; text: string; sub: boolean }[]>([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    const found = [...document.querySelectorAll<HTMLElement>("[data-doc] :is(h2, h3)[id]")];
    setHeads(found.map((h) => ({ id: h.id, text: h.textContent ?? "", sub: h.tagName === "H3" })));
    const seen = new IntersectionObserver((all) => all.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-70px 0px -70% 0px" });
    found.forEach((h) => seen.observe(h));
    return () => seen.disconnect();
  }, [path]);
  if (heads.length < 2) return null;
  return (
    <nav aria-label="On this page" className="text-[13px]">
      <p className="mb-2 font-medium">On this page</p>
      <ul className="flex flex-col gap-2">
        {heads.map((h) => (
          <li key={h.id} className={cn(h.sub && "pl-3")}>
            <a href={`#${h.id}`} className={cn("text-ink-3 hover:text-ink", h.id === active && "text-ink")}>
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
