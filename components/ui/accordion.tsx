"use client";

import { Plus } from "lucide-react";
import { Accordion as A } from "radix-ui";
import { cn } from "@/lib/utils";

type AccordionProps = {
  items: readonly { id: string; title: React.ReactNode; content: React.ReactNode }[];
  /** Which rows start open. */
  defaultOpen?: string[];
  className?: string;
};

/** Questions and answers as rows with a hairline between them. Any number can be open at once. */
export function Accordion({ items, defaultOpen, className }: AccordionProps) {
  return (
    <A.Root type="multiple" defaultValue={defaultOpen} className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((i) => (
        <A.Item key={i.id} value={i.id}>
          <A.Header>
            <A.Trigger className="group flex w-full items-center gap-4 py-3.5 text-left text-[14.5px] font-medium text-ink">
              <span className="flex-1">{i.title}</span>
              <Plus aria-hidden className="size-4 shrink-0 text-ink-3 transition-transform duration-[140ms] ease-sw group-data-[state=open]:rotate-45 motion-reduce:transition-none" />
            </A.Trigger>
          </A.Header>
          <A.Content className="max-w-[68ch] pr-8 pb-4 text-[14px] leading-relaxed text-ink-2">{i.content}</A.Content>
        </A.Item>
      ))}
    </A.Root>
  );
}
