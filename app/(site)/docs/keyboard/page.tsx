import type { Metadata } from "next";
import { Doc, H2, List, P, RefTable } from "@/components/site/doc";
import { Kbd } from "@/components/ui/kbd";

export const metadata: Metadata = { title: "Keyboard", description: "Shortcuts that mean the same thing everywhere.", alternates: { canonical: "/docs/keyboard" } };

const keys = (...k: string[]) => (
  <span className="flex gap-1">
    {k.map((x) => (
      <Kbd key={x}>{x}</Kbd>
    ))}
  </span>
);

export default function Page() {
  return (
    <Doc href="/docs/keyboard" title="Keyboard" lead="Every screen works without a mouse, and a key means the same thing everywhere.">
      <P>These are the conventions for our products. Components handle the keys inside themselves; the app-wide ones are yours to wire up.</P>
      <H2>Everywhere</H2>
      <RefTable mono={false} head={["Keys", "Does"]} rows={[[keys("Ctrl", "K"), "Search and commands"], [keys("Ctrl", "/"), "List every shortcut"], [keys("Ctrl", "B"), "Show or hide the sidebar"], [keys("G", "H"), "Go home. G then a letter goes to a main screen"], [keys("Esc"), "Back out one level"]]} />
      <H2>Lists</H2>
      <RefTable mono={false} head={["Keys", "Does"]} rows={[[keys("/"), "Jump to search"], [keys("↑", "↓"), "Move"], [keys("Enter"), "Open"], [keys("C"), "Create"], [keys("Ctrl", "E"), "Export"]]} />
      <H2>Forms and entry grids</H2>
      <RefTable mono={false} head={["Keys", "Does"]} rows={[[keys("Enter"), "Next field, then a new line"], [keys("Shift", "Enter"), "Back one field"], [keys("Ctrl", "Enter"), "Save"], [keys("Ctrl", "Delete"), "Remove the line"]]} />
      <H2>Counter</H2>
      <RefTable mono={false} head={["Keys", "Does"]} rows={[[keys("F2"), "Item"], [keys("F3"), "Customer"], [keys("F8"), "Discount"], [keys("F9"), "Payment"], [keys("F10"), "Save and print"]]} />
      <H2>Rules</H2>
      <List
        items={[
          "Keep all shortcuts in one list. No screen checks keys on its own.",
          "Ignore single letters while someone is typing. F-keys always work.",
          "Never take a key the browser needs, such as Ctrl + T or Ctrl + W.",
          "A shortcut is never the only way to do something.",
          "Pressing F10 twice must not save two bills.",
        ]}
      />
    </Doc>
  );
}
