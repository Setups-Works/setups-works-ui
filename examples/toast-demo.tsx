"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.success("Bill saved.", { description: "S-1042 for ₹1,240.50" })}>
        Success
      </Button>
      <Button variant="outline" onClick={() => toast("Note deleted.", { action: { label: "Undo", onClick: () => toast("Note restored.") } })}>
        With undo
      </Button>
      <Button variant="outline" onClick={() => toast.error("Couldn’t reach the printer. Check that it is on.")}>
        Error
      </Button>
    </div>
  );
}
