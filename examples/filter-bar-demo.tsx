"use client";

import { useState } from "react";
import { DatePicker } from "@/components/ui/date-picker";
import { Field } from "@/components/ui/field";
import { FilterBar } from "@/components/ui/filter-bar";
import { Select } from "@/components/ui/select";

export default function FilterBarDemo() {
  const [from, setFrom] = useState("");
  const [status, setStatus] = useState("");
  return (
    <FilterBar
      canClear={Boolean(from || status)}
      onClear={() => {
        setFrom("");
        setStatus("");
      }}
    >
      <Field label="From">
        <DatePicker value={from} onChange={setFrom} />
      </Field>
      <Field label="Status">
        <Select
          value={status}
          onValueChange={setStatus}
          placeholder="Any"
          options={[
            { value: "paid", label: "Paid" },
            { value: "due", label: "Due" },
          ]}
        />
      </Field>
    </FilterBar>
  );
}
