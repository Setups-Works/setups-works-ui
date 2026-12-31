"use client";

import { useState } from "react";
import { FilterPills } from "@/components/ui/filter-pills";

export default function FilterPillsDemo() {
  const [type, setType] = useState("all");
  return (
    <FilterPills
      label="File type"
      value={type}
      onValueChange={setType}
      options={[
        { value: "all", label: "All", count: 24 },
        { value: "images", label: "Images", count: 11 },
        { value: "documents", label: "Documents", count: 9 },
        { value: "audio", label: "Audio", count: 4 },
      ]}
    />
  );
}
