"use client";

import { useId, useState } from "react";
import { Switch } from "@/components/ui/switch";

export default function SwitchDemo() {
  const id = useId();
  const [on, setOn] = useState(true);
  return (
    <div className="flex w-full max-w-[340px] items-center justify-between gap-6">
      <label htmlFor={id}>
        <span className="block text-[14px] font-medium">Daily summary</span>
        <span className="block text-[12.5px] text-ink-3">{on ? "Sent at 9 pm every day." : "Not sent."}</span>
      </label>
      <Switch id={id} checked={on} onCheckedChange={setOn} />
    </div>
  );
}
