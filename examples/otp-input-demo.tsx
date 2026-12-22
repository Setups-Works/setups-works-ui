"use client";

import { useState } from "react";
import { OtpInput } from "@/components/ui/otp-input";

export default function OtpInputDemo() {
  const [code, setCode] = useState("");
  return (
    <div className="flex flex-col items-center gap-3">
      <OtpInput value={code} onChange={setCode} />
      <p className="text-[12.5px] text-ink-3" aria-live="polite">
        {code.length === 6 ? "All 6 digits entered." : "Type or paste the 6 digits we sent you."}
      </p>
    </div>
  );
}
