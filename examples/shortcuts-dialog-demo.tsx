"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ShortcutsDialog } from "@/components/ui/shortcuts-dialog";

export default function ShortcutsDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Keyboard shortcuts
      </Button>
      <ShortcutsDialog
        open={open}
        onOpenChange={setOpen}
        description="They work whenever you are not typing. On a Mac, use ⌘ in place of Ctrl."
        groups={[
          { title: "General", items: [{ label: "Add a task", keys: ["Q"] }, { label: "Search everything", keys: ["Ctrl", "+", "K"] }, { label: "Show this list", keys: ["?"] }] },
          { title: "Go to", items: [{ label: "Today", keys: ["G", "then", "T"] }, { label: "Upcoming", keys: ["G", "then", "U"] }, { label: "Inbox", keys: ["G", "then", "I"] }] },
          { title: "On a task", items: [{ label: "Open", keys: ["Enter"] }, { label: "Edit", keys: ["E"] }, { label: "Set priority", keys: ["1", "to", "4"] }] },
        ]}
      />
    </>
  );
}
