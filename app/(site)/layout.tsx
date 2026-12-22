import type { ReactNode } from "react";
import { Header } from "@/components/site/header";
import { blocks } from "@/content/blocks";
import { groups } from "@/content/components";
import { docsNav, guides, mainNav } from "@/content/nav";
import { site } from "@/lib/site";

const search = [
  { title: "Guides", items: [...guides, { href: "/colors", title: "Colors" }, { href: "/playground", title: "Playground" }] },
  ...groups.map((g) => ({ title: g.title, items: g.items.map((c) => ({ href: `/docs/components/${c.slug}`, title: c.title })) })),
  { title: "Blocks", items: blocks.map((b) => ({ href: `/blocks#${b.slug}`, title: b.title })) },
];

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-ctl focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <Header name={site.name} github={site.github} main={mainNav} docs={docsNav} search={search} />
      <div id="main" className="flex-1">
        {children}
      </div>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-wrap justify-between gap-2 px-4 py-6 text-[13px] text-ink-3 sm:px-6">
          <p>
            Built by{" "}
            <a href={site.company} className="text-ink-2 underline underline-offset-4 hover:text-ink">
              Setups Works
            </a>
            , on Radix and the shadcn registry.
          </p>
          <p className="flex gap-5">
            <a href="/llms.txt" className="hover:text-ink">
              llms.txt
            </a>
            <a href="/r/registry.json" className="hover:text-ink">
              Registry
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
