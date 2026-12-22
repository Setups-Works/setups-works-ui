"use client";

import { FilePlus, NotebookPen, Receipt, Settings2 } from "lucide-react";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandShortcut } from "@/components/ui/command";
import { Kbd } from "@/components/ui/kbd";

export default function CommandDemo() {
  return (
    <Command className="max-w-[440px] shadow-pop">
      <CommandInput placeholder="Search or jump to…" />
      <CommandList>
        <CommandEmpty>Nothing matches.</CommandEmpty>
        <CommandGroup heading="Create">
          <CommandItem>
            <FilePlus aria-hidden /> New bill
            <CommandShortcut>
              <Kbd>N</Kbd>
              <Kbd>B</Kbd>
            </CommandShortcut>
          </CommandItem>
          <CommandItem>
            <NotebookPen aria-hidden /> New note
          </CommandItem>
        </CommandGroup>
        <CommandGroup heading="Go to">
          <CommandItem>
            <Receipt aria-hidden /> Sales
            <CommandShortcut>
              <Kbd>G</Kbd>
              <Kbd>S</Kbd>
            </CommandShortcut>
          </CommandItem>
          <CommandItem>
            <Settings2 aria-hidden /> Settings
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}
