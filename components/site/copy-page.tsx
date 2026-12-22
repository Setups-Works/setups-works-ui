"use client";

import { Check, ChevronDown, Copy, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu";
import { toast } from "@/components/ui/toast";
import { useCopy } from "@/hooks/use-copy";

/** Copies this page as Markdown, ready to paste to an assistant, or opens it as text. */
export function CopyPage({ href }: { href: string }) {
  const { copied, copy } = useCopy();
  const get = async () => {
    try {
      const res = await fetch(href);
      if (!res.ok) throw new Error();
      await copy(await res.text());
    } catch {
      toast.error("Couldn’t load the page. Check your connection.");
    }
  };
  return (
    <div className="flex w-fit rounded-ctl shadow-[inset_0_0_0_1px_var(--line-2)]">
      <Button variant="ghost" className="rounded-r-none" onClick={get}>
        {copied ? <Check aria-hidden className="size-3.5" /> : <Copy aria-hidden className="size-3.5" />}
        <span aria-live="polite">{copied ? "Copied" : "Copy page"}</span>
      </Button>
      <Menu>
        <MenuTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="More ways to use this page" className="rounded-l-none border-l border-line-2">
            <ChevronDown aria-hidden className="size-3.5" />
          </Button>
        </MenuTrigger>
        <MenuContent>
          <MenuItem asChild>
            <a href={href} target="_blank" rel="noreferrer">
              <FileText aria-hidden className="size-4 text-ink-3" /> View as Markdown
            </a>
          </MenuItem>
          <MenuItem onSelect={() => copy(new URL(href, location.origin).href)}>
            <Copy aria-hidden className="size-4 text-ink-3" /> Copy Markdown link
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
