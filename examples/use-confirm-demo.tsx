"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useConfirm, usePrompt } from "@/components/ui/use-confirm";

export default function UseConfirmDemo() {
  const { ask, dialog: confirmDialog } = useConfirm();
  const { prompt, dialog: promptDialog } = usePrompt();
  const [name, setName] = useState("Reading list");

  const rename = async () => {
    const next = await prompt({ title: "Rename list", label: "Name", initial: name, confirmLabel: "Rename" });
    if (next) setName(next);
  };
  const clear = async () => {
    if (await ask({ title: `Clear “${name}”?`, description: "Every task in it is removed.", confirmLabel: "Clear list", tone: "destructive" })) setName("Untitled list");
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-[15px] font-semibold">{name}</p>
      <div className="flex gap-2">
        <Button variant="outline" onClick={rename}>
          Rename
        </Button>
        <Button variant="outline" onClick={clear}>
          Clear
        </Button>
      </div>
      {confirmDialog}
      {promptDialog}
    </div>
  );
}
