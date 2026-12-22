"use client";

import { ScanLine } from "lucide-react";
import { useState } from "react";
import { BarcodeInput } from "@/components/ui/barcode-input";

export default function BarcodeInputDemo() {
  const [last, setLast] = useState("Scan a pack, or type a name and press Enter.");
  return (
    <div className="flex w-full max-w-[360px] flex-col gap-2">
      <BarcodeInput
        aria-label="Item"
        prefix={<ScanLine aria-hidden className="size-4" />}
        placeholder="Scan or search an item"
        onScan={(code) => setLast(`Scanned ${code}`)}
        onSubmitText={(text) => setLast(`Searching for “${text}”`)}
      />
      <p className="text-[12.5px] text-ink-3" aria-live="polite">
        {last}
      </p>
    </div>
  );
}
