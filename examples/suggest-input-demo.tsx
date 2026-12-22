"use client";

import { useState } from "react";
import { Field } from "@/components/ui/field";
import { SuggestInput } from "@/components/ui/suggest-input";

export default function SuggestInputDemo() {
  const [city, setCity] = useState("");
  return (
    <Field label="City" hint="Pick one, or type your own." className="w-full max-w-[280px]">
      <SuggestInput value={city} onChange={setCity} suggestions={["Chennai", "Coimbatore", "Madurai", "Salem", "Trichy"]} />
    </Field>
  );
}
