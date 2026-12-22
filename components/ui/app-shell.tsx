"use client";

import { Menu as MenuIcon, PanelLeft, X, type LucideIcon } from "lucide-react";
import { Dialog as D } from "radix-ui";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { cn } from "@/lib/utils";

export type NavItem = { label: string; href: string; shortcut?: string; soon?: boolean };
export type NavGroup = { label: string; icon: LucideIcon; items: readonly NavItem[] };

type AppShellProps = {
  /** Product name, set in the brand face. */
  brand: string;
  nav: readonly NavGroup[];
  /** href of the page on screen. It marks the menu item and fills the breadcrumb. */
  current: string;
  /** Right side of the top bar: search, notifications, the user menu. */
  actions?: React.ReactNode;
  /** Start with the sidebar open on wide screens. */
  defaultExpanded?: boolean;
  /** Your router's link, for example next/link. */
  linkAs?: React.ElementType;
  /** "operations" gives a 1280 px page, "workspace" 1120 px, "full" the whole width. */
  width?: "workspace" | "operations" | "full";
  children: React.ReactNode;
};

const WIDTH = { workspace: "max-w-[1120px]", operations: "max-w-[1280px]", full: "max-w-none" } as const;

/**
 * The frame every product shares: a 48 px icon rail that opens to a 264 px panel, a 48 px top bar with the breadcrumb,
 * and a centred page. From 1280 px the panel pushes the page; narrower, it opens over it. Ctrl/⌘ + B toggles it.
 */
export function AppShell({ brand, nav, current, actions, defaultExpanded = true, linkAs: Link = "a", width = "operations", children }: AppShellProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const [drawer, setDrawer] = useState(false);
  const group = nav.find((g) => g.items.some((i) => i.href === current));
  const here = group?.items.find((i) => i.href === current);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "b") {
        e.preventDefault();
        if (matchMedia("(min-width: 1280px)").matches) setExpanded((v) => !v);
        else setDrawer((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const menu = (
    <nav aria-label="Main" className="flex flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-2">
      {nav.map((g) => (
        <div key={g.label}>
          <p className="flex h-8 items-center gap-2 px-2 text-[12px] font-medium text-ink-3">
            <g.icon aria-hidden className="size-4" />
            {g.label}
          </p>
          <ul className="flex flex-col gap-0.5">
            {g.items.map((item) => (
              <li key={item.href}>
                {item.soon ? (
                  <span className="flex h-8 items-center justify-between pr-2 pl-8 text-[13.5px] text-ink-3">
                    {item.label} <span className="text-[11px]">Soon</span>
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setDrawer(false)}
                    aria-current={item.href === current ? "page" : undefined}
                    className={cn("flex h-8 items-center justify-between rounded-tab pr-2 pl-8 text-[13.5px] text-ink-2 hover:bg-hover hover:text-ink pointer-coarse:h-10", item.href === current && "bg-press font-medium text-ink hover:bg-press")}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.shortcut && <Kbd>{item.shortcut}</Kbd>}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
  const wordmark = <span className="font-brand text-[22px] leading-none tracking-[-0.02em]">{brand}</span>;

  return (
    <div className="flex min-h-dvh bg-paper text-ink">
      <aside aria-label="Menu" className={cn("sticky top-0 hidden h-dvh w-12 shrink-0 flex-col items-center border-r border-line bg-side md:flex", expanded && "xl:hidden")}>
        <span aria-hidden className="grid h-12 place-items-center font-brand text-[22px] leading-none">
          {brand[0]}
        </span>
        {nav.map((g) => (
          <button
            key={g.label}
            type="button"
            aria-label={g.label}
            title={g.label}
            onClick={() => (matchMedia("(min-width: 1280px)").matches ? setExpanded(true) : setDrawer(true))}
            className={cn("my-0.5 grid size-9 place-items-center rounded-tab text-ink-3 hover:bg-hover hover:text-ink", g === group && "bg-press text-ink hover:bg-press")}
          >
            <g.icon aria-hidden className="size-4" />
          </button>
        ))}
      </aside>
      <aside aria-label="Menu" className={cn("sticky top-0 hidden h-dvh w-[264px] shrink-0 flex-col border-r border-line bg-side", expanded && "xl:flex")}>
        <div className="flex h-12 shrink-0 items-center border-b border-line px-4">{wordmark}</div>
        {menu}
      </aside>

      <D.Root open={drawer} onOpenChange={setDrawer}>
        <D.Portal>
          <D.Overlay className="sw-overlay fixed inset-0 z-40 bg-ink/20" />
          <D.Content aria-describedby={undefined} className="sw-pop fixed inset-y-0 left-0 z-50 flex w-[280px] max-w-[85vw] flex-col bg-side text-ink shadow-pop outline-none">
            <div className="flex h-12 shrink-0 items-center justify-between border-b border-line pr-2 pl-4">
              <D.Title className="flex">{wordmark}</D.Title>
              <D.Close asChild>
                <Button variant="ghost" size="icon" aria-label="Close menu">
                  <X aria-hidden className="size-4" />
                </Button>
              </D.Close>
            </div>
            {menu}
          </D.Content>
        </D.Portal>
      </D.Root>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center gap-2 border-b border-line bg-paper px-2 sm:px-3">
          <Button variant="ghost" size="icon" aria-label="Show menu" className="xl:hidden" onClick={() => setDrawer(true)}>
            <MenuIcon aria-hidden className="size-4" />
          </Button>
          <Button variant="ghost" size="icon" aria-label={expanded ? "Hide menu" : "Show menu"} aria-expanded={expanded} className="hidden xl:inline-flex" onClick={() => setExpanded(!expanded)}>
            <PanelLeft aria-hidden className="size-4" />
          </Button>
          {here && (
            <nav aria-label="Breadcrumb" className="min-w-0">
              <ol className="flex items-center gap-1.5 text-[13px]">
                <li className="hidden text-ink-3 sm:block">{group?.label}</li>
                <li aria-hidden className="hidden text-ink-4 sm:block">
                  /
                </li>
                <li aria-current="page" className="truncate font-medium">
                  {here.label}
                </li>
              </ol>
            </nav>
          )}
          <div className="ml-auto flex items-center gap-1">{actions}</div>
        </header>
        <main className={cn("mx-auto w-full flex-1 px-4 pt-6 pb-12 sm:px-6", WIDTH[width])}>{children}</main>
      </div>
    </div>
  );
}
