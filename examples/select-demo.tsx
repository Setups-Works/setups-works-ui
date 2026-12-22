"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { Select } from "@/components/ui/select";

const RATES = [
  { value: "0", label: "GST 0%" },
  { value: "5", label: "GST 5%" },
  { value: "18", label: "GST 18%" },
];

export default function SelectDemo() {
  const [rate, setRate] = useState<string>();
  return (
    <Field label="Tax rate" className="w-full max-w-[240px]">
      <Select value={rate} onValueChange={setRate} options={RATES} placeholder="Choose a rate" />
    </Field>
  );
}
