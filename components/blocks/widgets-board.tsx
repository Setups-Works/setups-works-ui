"use client";

import { ArrowRight, Ellipsis } from "lucide-react";
import { useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import type { Tint } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, MenuContent, MenuItem, MenuLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { PageHeader } from "@/components/ui/page-header";
import { toast } from "@/components/ui/toast";
import { useConfirm } from "@/components/ui/use-confirm";
import { WidgetCard, type WidgetBlock } from "@/components/ui/widget-card";

type Widget = { id: string; title: string; tint: Tint; large?: boolean; blocks: WidgetBlock[] };

const START: Widget[] = [
  {
    id: "day",
    title: "My day",
    tint: "green",
    large: true,
    blocks: [
      { id: "next", heading: "Coming up", lines: [{ id: "e1", title: "Dentist", detail: "Today, 4 pm" }, { id: "e2", title: "Family lunch", detail: "Friday, 1 pm" }] },
      { id: "due", heading: "To-dos", lines: [{ id: "t1", title: "Send the November invoice", detail: "Overdue", late: true, done: false }, { id: "t2", title: "Book train tickets", done: false }, { id: "t3", title: "Water the plants", done: true }] },
      { id: "go", buttons: [{ label: "Note", href: "/view/note-editor" }, { label: "Journal", href: "/view/journal" }, { label: "Ask", href: "/view/assistant" }] },
    ],
  },
  { id: "trip", title: "Goa", tint: "amber", blocks: [{ id: "d", lines: [{ id: "c", title: "12 days", detail: "3 January", big: true }] }] },
  { id: "notes", title: "Notes", tint: "blue", blocks: [{ id: "n", lines: [{ id: "n1", title: "Kitchen renovation", href: "/view/note-editor" }, { id: "n2", title: "Books to read", href: "/view/note-editor" }, { id: "n3", title: "Gift ideas", href: "/view/note-editor" }, { id: "n4", title: "Recipes", href: "/view/note-editor" }, { id: "n5", title: "Old addresses", href: "/view/note-editor" }] }] },
];

const EXAMPLES: { body: string; widget: Omit<Widget, "id"> }[] = [
  { body: "The days you wrote, in a row.", widget: { title: "Writing streak", tint: "violet", blocks: [{ id: "s", lines: [{ id: "s1", title: "3 days", detail: "Write today to keep it", big: true }] }] } },
  { body: "Steps and sleep, once your phone has synced.", widget: { title: "Health today", tint: "pink", blocks: [{ id: "h", lines: [{ id: "h1", title: "7,412 steps" }, { id: "h2", title: "6 h 53 min of sleep" }] }] } },
  { body: "A quote, a goal or a reminder to yourself.", widget: { title: "Remember", tint: "slate", blocks: [{ id: "w", lines: [{ id: "w1", title: "Finish one thing before the next." }] }] } },
];
const TINTS: Tint[] = ["green", "blue", "violet", "amber", "pink", "red", "slate"];

export default function WidgetsBoard() {
  const [widgets, setWidgets] = useState(START);
  const [sentence, setSentence] = useState("");
  const { ask, dialog } = useConfirm();
  const add = (w: Omit<Widget, "id">) => {
    setWidgets((all) => [...all, { ...w, id: crypto.randomUUID() }]);
    toast.success(`“${w.title}” added.`);
  };
  const change = (id: string, next: Partial<Widget>) => setWidgets((all) => all.map((w) => (w.id === id ? { ...w, ...next } : w)));
  const tick = (w: Widget, line: string, done: boolean) => change(w.id, { blocks: w.blocks.map((b) => ({ ...b, lines: b.lines?.map((l) => (l.id === line ? { ...l, done } : l)) })) });

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/widgets-board" width="workspace">
      {dialog}
      <PageHeader title="Your widgets" description="Say what you want to keep an eye on. Your widgets show here, and on your phone’s home screen." />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (sentence.trim().length < 3) return;
          toast("Your assistant would draft this widget for you to check.");
          setSentence("");
        }}
        className="flex items-center gap-2 max-sm:flex-col max-sm:items-stretch"
      >
        <Input value={sentence} onChange={(e) => setSentence(e.target.value)} maxLength={500} placeholder="My next 2 meetings and what’s due today" aria-label="Describe a widget" className="h-10" />
        <Button type="submit" size="lg" disabled={sentence.trim().length < 3}>
          Create <ArrowRight aria-hidden className="size-4" />
        </Button>
      </form>
      <p className="mt-2 text-[13px] text-ink-3">You’ll see it first, and can change everything before it is added.</p>

      {widgets.length > 0 && (
        <ul className="mt-6 grid auto-rows-[155px] grid-flow-dense grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-4">
          {widgets.map((w) => (
            <li key={w.id} className={w.large ? "row-span-2" : undefined}>
              <WidgetCard
                className="max-w-none"
                title={w.title}
                tint={w.tint}
                size={w.large ? "large" : "medium"}
                blocks={w.blocks}
                onDoneChange={(line, done) => tick(w, line, done)}
                menu={
                  <Menu>
                    <MenuTrigger asChild>
                      <Button variant="ghost" size="icon" aria-label={`Options for ${w.title}`} className="-my-1 -mr-1.5">
                        <Ellipsis aria-hidden className="size-4" />
                      </Button>
                    </MenuTrigger>
                    <MenuContent>
                      <MenuItem onSelect={() => change(w.id, { large: !w.large })}>{w.large ? "Make it smaller" : "Make it larger"}</MenuItem>
                      <MenuSeparator />
                      <MenuLabel>Colour</MenuLabel>
                      <MenuRadioGroup value={w.tint} onValueChange={(t) => change(w.id, { tint: TINTS.find((x) => x === t) ?? w.tint })}>
                        {TINTS.map((t) => (
                          <MenuRadioItem key={t} value={t} className="capitalize">
                            <span aria-hidden className={`at-${t} size-3 rounded-pill bg-(--abf)`} /> {t}
                          </MenuRadioItem>
                        ))}
                      </MenuRadioGroup>
                      <MenuSeparator />
                      <MenuItem
                        tone="critical"
                        onSelect={async () => {
                          if (await ask({ title: "Delete this widget?", description: `“${w.title}” also leaves your phone’s home screen. What it shows stays where it is.`, confirmLabel: "Delete widget", tone: "destructive" })) setWidgets((all) => all.filter((x) => x.id !== w.id));
                        }}
                      >
                        Delete
                      </MenuItem>
                    </MenuContent>
                  </Menu>
                }
              />
            </li>
          ))}
        </ul>
      )}

      <h2 className="mt-9 mb-3 text-[15px] font-semibold">Start from an example</h2>
      <ul className="grid gap-3 sm:grid-cols-3">
        {EXAMPLES.map((x) => (
          <li key={x.widget.title}>
            <button type="button" onClick={() => add(x.widget)} className="flex h-full w-full flex-col gap-1 rounded-card bg-raised p-4 text-left shadow-[inset_0_0_0_1px_var(--line)] hover:bg-hover">
              <span className="text-[14.5px] font-semibold">{x.widget.title}</span>
              <span className="text-[13.5px] text-ink-2">{x.body}</span>
            </button>
          </li>
        ))}
      </ul>
    </AppShell>
  );
}
