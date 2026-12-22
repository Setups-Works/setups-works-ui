"use client";

import { Copy, Ellipsis, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Menu, MenuContent, MenuItem, MenuLabel, MenuSeparator, MenuTrigger } from "@/components/ui/menu";

export default function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Bill actions">
          <Ellipsis aria-hidden className="size-4" />
        </Button>
      </MenuTrigger>
      <MenuContent align="start">
        <MenuLabel>Bill S-1042</MenuLabel>
        <MenuItem>
          <Pencil aria-hidden className="size-4 text-ink-3" /> Edit
        </MenuItem>
        <MenuItem>
          <Copy aria-hidden className="size-4 text-ink-3" /> Duplicate
        </MenuItem>
        <MenuSeparator />
        <MenuItem tone="critical">
          <Trash2 aria-hidden className="size-4" /> Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
