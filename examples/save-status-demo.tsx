"use client";

import { useState } from "react";
import { SaveStatus } from "@/components/ui/save-status";
import { Textarea } from "@/components/ui/textarea";
import { useAutosave } from "@/hooks/use-autosave";

// stands in for a request to your server
const save = () => new Promise((done) => setTimeout(done, 600));

export default function SaveStatusDemo() {
  const [text, setText] = useState("Tiles: two quotes in, one to come.");
  const state = useAutosave(text, save);
  return (
    <div className="w-full max-w-[440px]">
      <Textarea aria-label="Note" rows={4} value={text} onChange={(e) => setText(e.target.value)} />
      <SaveStatus state={state} className="mt-2" />
    </div>
  );
}
