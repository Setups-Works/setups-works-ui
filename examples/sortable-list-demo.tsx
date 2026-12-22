"use client";

import { useState } from "react";
import { SortableList } from "@/components/ui/sortable-list";

export default function SortableListDemo() {
  const [cards, setCards] = useState(["Your day", "Jump back in", "Journal", "Up next"]);
  return (
    <SortableList className="max-w-[340px]" items={cards} getId={(c) => c} getLabel={(c) => c} onReorder={setCards}>
      {(card) => <p className="py-2.5 text-[14px]">{card}</p>}
    </SortableList>
  );
}
