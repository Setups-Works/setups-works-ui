"use client";

import { ContextMenu as M } from "radix-ui";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

export const ContextMenu = M.Root;
export const ContextMenuTrigger = M.Trigger;

/** Right-click menu for one thing on the page. Long press opens it on touch. Leave text fields with the browser’s own menu. */
export const ContextMenuContent = forwardRef<HTMLDivElement, M.ContextMenuContentProps>(function ContextMenuContent({ className, ...props }, ref) {
  return (
    <M.Portal>
      <M.Content ref={ref} collisionPadding={8} className={cn("z-50 min-w-[200px] rounded-card bg-raised p-1.5 text-[13.5px] text-ink shadow-pop outline-none", className)} {...props} />
    </M.Portal>
  );
});

export const ContextMenuItem = forwardRef<HTMLDivElement, M.ContextMenuItemProps & { tone?: "default" | "critical" }>(function ContextMenuItem({ className, tone = "default", ...props }, ref) {
  return (
    <M.Item
      ref={ref}
      className={cn("flex h-8 cursor-default items-center gap-2 rounded-ctl px-2.5 outline-none select-none data-[disabled]:opacity-45 data-[highlighted]:bg-hover pointer-coarse:h-10", tone === "critical" && "text-critical", className)}
      {...props}
    />
  );
});

export const ContextMenuLabel = forwardRef<HTMLDivElement, M.ContextMenuLabelProps>(function ContextMenuLabel({ className, ...props }, ref) {
  return <M.Label ref={ref} className={cn("px-2.5 py-1.5 text-[12px] text-ink-3", className)} {...props} />;
});

export const ContextMenuSeparator = forwardRef<HTMLDivElement, M.ContextMenuSeparatorProps>(function ContextMenuSeparator({ className, ...props }, ref) {
  return <M.Separator ref={ref} className={cn("-mx-1.5 my-1.5 h-px bg-line", className)} {...props} />;
});
