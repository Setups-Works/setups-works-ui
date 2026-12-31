"use client";

import { ListChecks } from "lucide-react";
import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { ItemGroup, ItemRow } from "@/components/ui/item-group";

export default function ItemGroupDemo() {
  const [done, setDone] = useState<string[]>([]);
  return (
    <ItemGroup className="max-w-[440px]" icon={<ListChecks />} title="Due today" open={{ label: "Open to-dos", href: "/view/task-planner" }} note="2 more in your to-do list">
      {[
        ["Send the November invoice", "Today"],
        ["Call the electrician", "Today, 4 pm"],
      ].map(([title = "", detail]) => (
        <ItemRow key={title} title={title} detail={detail} href="/view/task-planner" done={done.includes(title)} before={<Checkbox aria-label={title} checked={done.includes(title)} onChange={(e) => setDone((d) => (e.target.checked ? [...d, title] : d.filter((x) => x !== title)))} />} />
      ))}
    </ItemGroup>
  );
}
