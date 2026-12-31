"use client";

import { useState } from "react";
import { TargetPicker } from "@/components/ui/target-picker";

const TARGETS = [
  { id: "1", title: "Dentist", hint: "Tomorrow, 10:30 am" },
  { id: "2", title: "Call the dentist about the bill", hint: "No date" },
  { id: "3", title: "Dentist follow-up", hint: "14 Jan" },
];

export default function TargetPickerDemo() {
  const [one, setOne] = useState<string[]>([]);
  const [many, setMany] = useState(["1", "3"]);
  return (
    <div className="grid w-full max-w-[640px] gap-6 sm:grid-cols-2">
      <TargetPicker targets={TARGETS} picked={one} onPickedChange={setOne} />
      <TargetPicker multiple targets={TARGETS} picked={many} onPickedChange={setMany} />
    </div>
  );
}
