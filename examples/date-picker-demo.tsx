"use client";

import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";

export default function DatePickerDemo() {
  const [date, setDate] = useState("2026-12-22");
  return (
    <Field label="Invoice date" hint="This financial year only." className="w-full max-w-[240px]">
      <DatePicker value={date} onChange={setDate} min="2026-04-01" max="2027-03-31" />
    </Field>
  );
}
