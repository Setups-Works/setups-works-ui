"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Appearance } from "@/components/site/appearance";
import { BrandMark } from "@/components/site/brand-mark";
import { CommandMenu } from "@/components/site/command-menu";
import { DocsNav } from "@/components/site/docs-nav";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export type NavEntry = { href: string; title: string };
export type NavSection = { title: string; items: NavEntry[] };

export function Header({ name, github, main, docs, search }: { name: string; github: string; main: NavEntry[]; docs: NavSection[]; search: NavSection[] }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  // the longest match wins, so a component page lights up Components and not Docs
  const active = main.filter((m) => path === m.href || path.startsWith(`${m.href}/`)).sort((a, b) => b.href.length - a.href.length)[0];
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-1 px-4 sm:px-6">
        <Link href="/" className="mr-4 flex shrink-0 items-center gap-2 rounded-tab whitespace-nowrap font-brand text-[24px] leading-none tracking-[-0.02em]">
          <BrandMark />
          {name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {main.map((m) => (
            <Link key={m.href} href={m.href} aria-current={m === active ? "page" : undefined} className={cn("rounded-tab px-2.5 py-1.5 text-[13.5px] text-ink-2 hover:bg-hover hover:text-ink", m === active && "font-medium text-ink")}>
              {m.title}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <CommandMenu entries={search} />
          <a href={github} className="hidden rounded-tab px-2.5 py-1.5 text-[13.5px] text-ink-2 hover:bg-hover hover:text-ink sm:block">
            GitHub
          </a>
          <Appearance />
          <Button variant="ghost" size="icon" aria-label="Menu" className="md:hidden" onClick={() => setOpen(true)}>
            {open ? <X aria-hidden className="size-4" /> : <Menu aria-hidden className="size-4" />}
          </Button>
        </div>
      </div>
      <Sheet open={open} onOpenChange={setOpen} title={name} className="max-w-[320px]">
        <DocsNav sections={[{ title: "Site", items: main }, ...docs]} />
      </Sheet>
    </header>
  );
}
