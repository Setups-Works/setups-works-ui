"use client";

import { Copy, Pencil, Pin, Trash2 } from "lucide-react";
import { useState } from "react";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu";

export default function ContextMenuDemo() {
  const [pinned, setPinned] = useState(false);
  return (
    <ContextMenu>
      <ContextMenuTrigger className="block w-full max-w-[340px] rounded-card bg-raised p-4 shadow-[inset_0_0_0_1px_var(--line-2)]">
        <span className="flex items-center gap-2 font-medium">
          Kitchen renovation {pinned && <Pin aria-label="Pinned" className="size-3.5 text-ink-3" />}
        </span>
        <span className="mt-1 block text-[13.5px] text-ink-3">Right-click this note, or press and hold it.</span>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Note</ContextMenuLabel>
        <ContextMenuItem>
          <Pencil aria-hidden className="size-4 text-ink-3" /> Rename
        </ContextMenuItem>
        <ContextMenuItem onSelect={() => setPinned(!pinned)}>
          <Pin aria-hidden className="size-4 text-ink-3" /> {pinned ? "Unpin" : "Pin"}
        </ContextMenuItem>
        <ContextMenuItem>
          <Copy aria-hidden className="size-4 text-ink-3" /> Copy link
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem tone="critical">
          <Trash2 aria-hidden className="size-4" /> Delete
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
