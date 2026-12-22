"use client";

import { Share2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ShareDialog } from "@/components/ui/share-dialog";

export default function ShareDialogDemo() {
  const [open, setOpen] = useState(false);
  const [url, setUrl] = useState<string | null>(null);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <Share2 aria-hidden className="size-4" /> Share
      </Button>
      <ShareDialog open={open} onOpenChange={setOpen} title="Share note" noun="this note" detail="They see the note as it is now, without your comments." url={url} onToggle={(on) => setUrl(on ? "https://example.com/s/kitchen-renovation" : null)} />
    </>
  );
}
