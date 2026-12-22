"use client";

import { SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, MenuCheckboxItem, MenuContent, MenuLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";

export default function MenuChoices() {
  const [sort, setSort] = useState("date");
  const [completed, setCompleted] = useState(false);
  return (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="outline">
          <SlidersHorizontal aria-hidden className="size-4" /> View
        </Button>
      </MenuTrigger>
      <MenuContent align="start">
        <MenuLabel>Sort by</MenuLabel>
        <MenuRadioGroup value={sort} onValueChange={setSort}>
          <MenuRadioItem value="date">Date</MenuRadioItem>
          <MenuRadioItem value="priority">Priority</MenuRadioItem>
          <MenuRadioItem value="name">Name</MenuRadioItem>
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuCheckboxItem checked={completed} onCheckedChange={setCompleted}>
          Completed tasks
        </MenuCheckboxItem>
      </MenuContent>
    </Menu>
  );
}
