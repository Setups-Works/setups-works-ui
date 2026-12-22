"use client";

import { Blocks, FileText, Search, SwatchBook } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";
import type { NavEntry } from "@/components/site/header";

/** Search over every page of the site. ⌘K, Ctrl K or / opens it. */
export function CommandMenu({ entries }: { entries: { title: string; items: NavEntry[] }[] }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-label="Search" className="flex size-8 items-center justify-center gap-2 rounded-ctl text-[13px] text-ink-3 hover:bg-hover md:w-[220px] md:justify-start md:bg-side md:px-2.5 md:shadow-[inset_0_0_0_1px_var(--line)]">
        <Search aria-hidden className="size-4 md:size-3.5" />
        <span className="hidden flex-1 text-left md:inline">Search</span>
        <Kbd className="hidden md:inline-flex">⌘K</Kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search components, blocks and guides" />
        <CommandList>
          <CommandEmpty>Nothing matches.</CommandEmpty>
          {entries.map((g) => {
            const Icon = g.title === "Blocks" ? Blocks : g.title === "Guides" ? FileText : SwatchBook;
            return (
              <CommandGroup key={g.title} heading={g.title}>
                {g.items.map((i) => (
                  <CommandItem
                    key={i.href}
                    value={`${i.title} ${g.title}`}
                    onSelect={() => {
                      setOpen(false);
                      router.push(i.href);
                    }}
                  >
                    <Icon aria-hidden /> {i.title}
                  </CommandItem>
                ))}
              </CommandGroup>
            );
          })}
        </CommandList>
      </CommandDialog>
    </>
  );
}
