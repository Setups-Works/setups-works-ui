"use client";

import { Keyboard, SlidersHorizontal, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@/components/ui/context-menu";
import { EmptyState } from "@/components/ui/empty-state";
import { Menu, MenuCheckboxItem, MenuContent, MenuLabel, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { PageHeader } from "@/components/ui/page-header";
import { QuickAdd } from "@/components/ui/quick-add";
import { ShortcutsDialog } from "@/components/ui/shortcuts-dialog";
import { TaskRow } from "@/components/ui/task-row";
import { toast } from "@/components/ui/toast";
import { dayLabel, timeLabel, type ParsedTask } from "@/lib/task-text";

const TODAY = "2026-12-22";
const PRIORITY = { 1: "Urgent", 2: "High", 3: "Medium", 4: "Low" } as const;

type Task = ParsedTask & { id: number; done: boolean };
const START: Task[] = [
  { id: 1, title: "Send the November invoice", due: "2026-12-20", priority: 1, done: false },
  { id: 2, title: "Book train tickets", due: TODAY, priority: 2, done: false },
  { id: 3, title: "Call the electrician", due: TODAY, time: "16:30", done: false },
  { id: 4, title: "Water the plants", due: TODAY, repeat: "daily", done: true },
  { id: 5, title: "Dentist", due: "2026-12-23", time: "10:30", done: false },
  { id: 6, title: "Submit the claim form", due: "2026-12-24", priority: 3, done: false },
  { id: 7, title: "Find a frame for the poster", done: false },
];

const SHORTCUTS = [
  { title: "Anywhere", items: [{ label: "Add a task", keys: ["Q"] }, { label: "Show this list", keys: ["?"] }] },
  { title: "In the task box", items: [{ label: "Add it", keys: ["Enter"] }, { label: "Priority", keys: ["p1", "to", "p4"] }] },
];

/** Groups by day or by priority, keeping the order given. Late tasks share one group. */
function groupTasks(tasks: Task[], by: string) {
  const groups = new Map<string, Task[]>();
  for (const t of tasks) {
    const name = by === "priority" ? (t.priority ? PRIORITY[t.priority] : "No priority") : !t.due ? "No date" : t.due < TODAY ? "Overdue" : dayLabel(t.due, TODAY);
    groups.set(name, [...(groups.get(name) ?? []), t]);
  }
  return [...groups];
}

export default function TaskPlanner() {
  const [tasks, setTasks] = useState(START);
  const [group, setGroup] = useState("date");
  const [completed, setCompleted] = useState(true);
  const [help, setHelp] = useState(false);
  const box = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const busy = e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable], [role=dialog], [role=menu]");
      if (busy || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key.toLowerCase() === "q") {
        e.preventDefault();
        box.current?.focus();
      }
      if (e.key === "?") setHelp(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const change = (id: number, to: Partial<Task>) => setTasks((all) => all.map((t) => (t.id === id ? { ...t, ...to } : t)));
  const remove = (task: Task) => {
    setTasks((all) => all.filter((t) => t.id !== task.id));
    toast("Task deleted.", { action: { label: "Undo", onClick: () => setTasks((all) => [...all, task]) } });
  };
  const shown = tasks
    .filter((t) => completed || !t.done)
    .sort((a, b) => (group === "priority" ? (a.priority ?? 5) - (b.priority ?? 5) : 0) || (a.due ?? "9").localeCompare(b.due ?? "9") || (a.time ?? "99").localeCompare(b.time ?? "99"));
  const left = tasks.filter((t) => !t.done).length;

  return (
    <AppShell
      brand="Workspace"
      nav={workspaceNav}
      current="/view/task-planner"
      width="workspace"
      actions={
        <Button variant="ghost" size="icon" aria-label="Keyboard shortcuts" onClick={() => setHelp(true)}>
          <Keyboard aria-hidden className="size-4" />
        </Button>
      }
    >
      <div className="mx-auto max-w-[760px]">
        <PageHeader
          title="Tasks"
          description={left === 0 ? "Nothing left to do." : `${left} to do`}
          actions={
            <Menu>
              <MenuTrigger asChild>
                <Button variant="outline">
                  <SlidersHorizontal aria-hidden className="size-4" /> View
                </Button>
              </MenuTrigger>
              <MenuContent>
                <MenuLabel>Group by</MenuLabel>
                <MenuRadioGroup value={group} onValueChange={setGroup}>
                  <MenuRadioItem value="date">Date</MenuRadioItem>
                  <MenuRadioItem value="priority">Priority</MenuRadioItem>
                </MenuRadioGroup>
                <MenuSeparator />
                <MenuCheckboxItem checked={completed} onCheckedChange={setCompleted}>
                  Completed tasks
                </MenuCheckboxItem>
              </MenuContent>
            </Menu>
          }
        />
        <QuickAdd ref={box} today={TODAY} onAdd={(t) => setTasks((all) => [...all, { ...t, id: Math.max(0, ...all.map((x) => x.id)) + 1, done: false }])} />
        {shown.length === 0 && <EmptyState className="mt-8" title="You’re all clear." />}
        {groupTasks(shown, group).map(([name, list]) => (
          <section key={name} aria-label={name} className="mt-7">
            <h2 className="mb-1 border-b border-line px-2 pb-2 text-[13.5px] font-semibold">
              {name} <span className="font-normal text-ink-3 tabular-nums">{list.length}</span>
            </h2>
            {/* each row is its own list, so the right-click menu can wrap it */}
            {list.map((t) => (
              <ContextMenu key={t.id}>
                <ContextMenuTrigger asChild>
                  <ul>
                    <TaskRow
                      title={t.title}
                      done={t.done}
                      overdue={!!t.due && t.due < TODAY}
                      meta={
                        <span className="flex items-center gap-2">
                          {t.priority && group !== "priority" && <Badge tint={t.priority === 1 ? "red" : t.priority === 2 ? "amber" : "slate"}>{PRIORITY[t.priority]}</Badge>}
                          {[t.due && (group === "priority" || t.due < TODAY) && dayLabel(t.due, TODAY), t.time && timeLabel(t.time)].filter(Boolean).join(", ")}
                        </span>
                      }
                      onDoneChange={(done) => change(t.id, { done })}
                      onDelete={() => remove(t)}
                    />
                  </ul>
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuItem onSelect={() => change(t.id, { done: !t.done })}>{t.done ? "Mark as not done" : "Mark as done"}</ContextMenuItem>
                  <ContextMenuItem onSelect={() => change(t.id, { due: TODAY, time: undefined })}>Move to today</ContextMenuItem>
                  <ContextMenuItem onSelect={() => change(t.id, { due: undefined, time: undefined })}>Remove date</ContextMenuItem>
                  <ContextMenuSeparator />
                  <ContextMenuItem tone="critical" onSelect={() => remove(t)}>
                    <Trash2 aria-hidden className="size-4" /> Delete
                  </ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>
            ))}
          </section>
        ))}
      </div>
      <ShortcutsDialog open={help} onOpenChange={setHelp} groups={SHORTCUTS} description="They work whenever you are not typing." />
    </AppShell>
  );
}
