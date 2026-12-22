"use client";

import { useState } from "react";
import { Segmented } from "@/components/ui/choice";

export default function ChoiceSegmented() {
  const [view, setView] = useState("week");
  return (
    <Segmented
      aria-label="Period"
      value={view}
      onValueChange={setView}
      options={[
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ]}
    />
  );
}
