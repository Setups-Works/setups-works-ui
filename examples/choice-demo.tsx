"use client";

import { useState } from "react";
import { ChoiceCards } from "@/components/ui/choice";
import { Field } from "@/components/ui/field";

const KINDS = [
  { value: "retail", label: "Retail", description: "Sells to people at a counter." },
  { value: "wholesale", label: "Wholesale", description: "Sells to other shops." },
];

export default function ChoiceDemo() {
  const [kind, setKind] = useState("retail");
  return (
    <Field label="What kind of business is it?" className="w-full max-w-[460px]">
      <ChoiceCards value={kind} onValueChange={setKind} options={KINDS} />
    </Field>
  );
}
