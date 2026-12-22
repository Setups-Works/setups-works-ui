"use client";

import { Command as C } from "cmdk";
import { Search } from "lucide-react";
import { Dialog as D } from "radix-ui";
import { cn } from "@/lib/utils";

/** Filterable list driven by the keyboard. Use it inline, or inside CommandDialog for a ⌘K palette. */
export function Command({ className, ...props }: React.ComponentProps<typeof C>) {
  return <C className={cn("flex w-full flex-col overflow-hidden rounded-card bg-raised text-ink", className)} {...props} />;
}

export function CommandDialog({ open, onOpenChange, title = "Search", children }: { open: boolean; onOpenChange: (open: boolean) => void; title?: string; children: React.ReactNode }) {
  return (
    <D.Root open={open} onOpenChange={onOpenChange}>
      <D.Portal>
        <D.Overlay className="sw-overlay fixed inset-0 z-50 bg-ink/30" />
        <D.Content aria-describedby={undefined} className="sw-pop fixed top-[12dvh] left-1/2 z-50 w-[calc(100%-2rem)] max-w-[560px] -translate-x-1/2 rounded-card bg-raised shadow-pop outline-none">
          <D.Title className="sr-only">{title}</D.Title>
          <Command>{children}</Command>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

export function CommandInput({ className, ...props }: React.ComponentProps<typeof C.Input>) {
  return (
    <div className="flex items-center gap-2.5 border-b border-line px-4">
      <Search aria-hidden className="size-4 shrink-0 text-ink-3" />
      <C.Input className={cn("h-12 w-full bg-transparent text-[14px] outline-none placeholder:text-ink-4", className)} {...props} />
    </div>
  );
}

export function CommandList({ className, ...props }: React.ComponentProps<typeof C.List>) {
  return <C.List className={cn("max-h-[340px] scroll-py-1.5 overflow-y-auto overscroll-contain p-1.5", className)} {...props} />;
}

export function CommandEmpty(props: React.ComponentProps<typeof C.Empty>) {
  return <C.Empty className="py-8 text-center text-[13.5px] text-ink-3" {...props} />;
}

export function CommandGroup({ className, ...props }: React.ComponentProps<typeof C.Group>) {
  return <C.Group className={cn("[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[12px] [&_[cmdk-group-heading]]:text-ink-3", className)} {...props} />;
}

export function CommandItem({ className, ...props }: React.ComponentProps<typeof C.Item>) {
  return (
    <C.Item
      className={cn(
        "flex h-9 cursor-default items-center gap-2.5 rounded-ctl px-2.5 text-[13.5px] outline-none select-none data-[disabled=true]:opacity-45 data-[selected=true]:bg-hover pointer-coarse:h-10",
        "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-ink-3",
        className,
      )}
      {...props}
    />
  );
}

/** Put a <Kbd> here to show an item's shortcut on the right. */
export function CommandShortcut({ className, ...props }: React.ComponentProps<"span">) {
  return <span className={cn("ml-auto flex items-center gap-1 text-[12px] text-ink-3", className)} {...props} />;
}
