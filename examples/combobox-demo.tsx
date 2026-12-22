"use client";

import { useState } from "react";
import { Combobox } from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";

const SUPPLIERS = [
  { value: "anbu", label: "Anbu Distributors", description: "Chennai" },
  { value: "kaveri", label: "Kaveri Medicals", description: "Trichy" },
  { value: "marina", label: "Marina Surgicals", description: "Chennai" },
  { value: "nila", label: "Nila Pharma Agencies", description: "Madurai" },
  { value: "vaigai", label: "Vaigai Traders", description: "Madurai", disabled: true },
];

export default function ComboboxDemo() {
  const [supplier, setSupplier] = useState<string>();
  return (
    <Field label="Supplier" className="w-full max-w-[320px]">
      <Combobox value={supplier} onValueChange={setSupplier} options={SUPPLIERS} placeholder="Search suppliers" />
    </Field>
  );
}
