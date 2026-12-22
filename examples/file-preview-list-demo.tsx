"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { FilePreviewList } from "@/components/ui/file-preview-list";

export default function FilePreviewListDemo() {
  const picker = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>(() => [new File(["Batch,Expiry\nA2291,03/27\n"], "stock.csv", { type: "text/csv", lastModified: 0 })]);
  return (
    <div className="flex w-full max-w-[400px] flex-col gap-3">
      <FilePreviewList files={files} onRemove={(i) => setFiles((all) => all.filter((_, j) => j !== i))} />
      <input
        ref={picker}
        type="file"
        multiple
        hidden
        onChange={(e) => {
          const picked = [...(e.target.files ?? [])];
          setFiles((all) => [...all, ...picked]);
          e.target.value = "";
        }}
      />
      <Button variant="outline" onClick={() => picker.current?.click()}>
        Choose files
      </Button>
    </div>
  );
}
