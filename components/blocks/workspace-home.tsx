"use client";

import { ArrowUpRight, CalendarCheck, CheckSquare, FileText, History, Home, NotebookPen } from "lucide-react";
import { useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Segmented } from "@/components/ui/choice";
import { EmptyState } from "@/components/ui/empty-state";
import { ProgressRing } from "@/components/ui/progress-ring";
import { QuickAdd } from "@/components/ui/quick-add";
import { TaskRow } from "@/components/ui/task-row";
import { toast } from "@/components/ui/toast";
import { streakOf, WeekStrip } from "@/components/ui/week-strip";
import { dayLabel } from "@/lib/task-text";

const RECENT = [
  { kind: "note", title: "Kitchen renovation", when: "2 hours ago" },
  { kind: "chat", title: "Trip ideas for January", when: "Yesterday" },
  { kind: "note", title: "Books to read", when: "Yesterday" },
  { kind: "chat", title: "Rewrite the invoice email", when: "Sunday" },
];

const TODAY = "2026-12-22";
const WROTE = ["2026-12-18", "2026-12-20", "2026-12-21"];

function CardHead({ icon: Icon, title, meta, href }: { icon: typeof Home; title: string; meta?: string; href: string }) {
  return (
    <div className="mb-4 flex items-center gap-2">
      <Icon aria-hidden className="size-4 text-ink-3" />
      <h2 className="text-[15px] font-semibold">{title}</h2>
      {meta && <span className="text-[12.5px] text-ink-3">{meta}</span>}
      <a href={href} aria-label={`Open ${title}`} className="ml-auto grid size-8 place-items-center rounded-tab text-ink-3 hover:bg-hover hover:text-ink">
        <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </div>
  );
}

export default function WorkspaceHome() {
  const [filter, setFilter] = useState("all");
  const [tasks, setTasks] = useState([
    { id: 1, title: "Send the November invoice", done: false, meta: "20 Dec", overdue: true },
    { id: 2, title: "Book train tickets", done: false, meta: "Today", overdue: false },
    { id: 3, title: "Call the electrician", done: false, meta: "Today", overdue: false },
    { id: 4, title: "Water the plants", done: true, meta: "Today", overdue: false },
    { id: 5, title: "Review the lease", done: true, meta: "Today", overdue: false },
  ]);
  const done = tasks.filter((t) => t.done).length;
  const overdue = tasks.filter((t) => t.overdue && !t.done).length;
  const recent = RECENT.filter((r) => filter === "all" || r.kind === filter);

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/workspace-home" width="workspace" actions={<Avatar name="Asha Raman" size="sm" />}>
      <header className="mb-6">
        <p className="text-[13.5px] text-ink-3">Good morning, Asha</p>
        <h1 className="mt-1 font-display text-[clamp(30px,4vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]">Tuesday, 22 December</h1>
        <p className="mt-2 text-[14px] text-ink-2">
          {overdue > 0 && `${overdue} overdue · `}
          {tasks.length - done - overdue} left today
        </p>
        <QuickAdd
          className="mt-5 max-w-[620px]"
          today={TODAY}
          defaultDue={TODAY}
          onAdd={(t) => {
            // this page shows today only
            if (t.due && t.due !== TODAY) return void toast(`Added for ${dayLabel(t.due, TODAY)}.`);
            setTasks((all) => [...all, { id: Math.max(0, ...all.map((x) => x.id)) + 1, title: t.title, done: false, meta: "Today", overdue: false }]);
          }}
        />
      </header>

      <div className="grid gap-[18px] min-[900px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-[18px]">
          <Card>
            <CardHead icon={CalendarCheck} title="Your day" href="/view/task-planner" />
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <ProgressRing value={tasks.length ? (done / tasks.length) * 100 : 0} label="Tasks done today">
                <span className="text-[26px] leading-none font-semibold tabular-nums">
                  {done}/{tasks.length}
                </span>
                <span className="mt-1 text-[12px] text-ink-3">done</span>
              </ProgressRing>
              {tasks.length > 0 ? (
                <ul className="w-full min-w-0 flex-1">
                  {tasks.map((t) => (
                    <TaskRow
                      key={t.id}
                      {...t}
                      onDoneChange={(d) => setTasks((all) => all.map((x) => (x.id === t.id ? { ...x, done: d } : x)))}
                      onDelete={() => setTasks((all) => all.filter((x) => x.id !== t.id))}
                    />
                  ))}
                </ul>
              ) : (
                <EmptyState className="flex-1" title="You’re clear for today." />
              )}
            </div>
          </Card>

          <Card>
            <CardHead icon={History} title="Jump back in" href="/view/note-editor" />
            <Segmented
              aria-label="Show"
              value={filter}
              onValueChange={setFilter}
              options={[
                { value: "all", label: "All" },
                { value: "note", label: "Notes" },
                { value: "chat", label: "Chats" },
              ]}
            />
            <ul className="mt-3">
              {recent.map((r) => (
                <li key={r.title}>
                  <a href="#open" className="flex h-10 items-center gap-3 rounded-ctl px-2 hover:bg-hover">
                    <FileText aria-hidden className="size-4 text-ink-3" />
                    <span className="min-w-0 flex-1 truncate">{r.title}</span>
                    <span className="text-[12.5px] text-ink-3">{r.when}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex min-w-0 flex-col gap-[18px]">
          <Card>
            <CardHead icon={NotebookPen} title="Journal" meta={`${streakOf(WROTE, TODAY)} days in a row`} href="/view/journal" />
            <WeekStrip marked={WROTE} today={TODAY} markedLabel="entry written" />
            <Button variant="outline" className="mt-4 w-full" asChild>
              <a href="/view/journal">Write today’s entry</a>
            </Button>
          </Card>
          <Card>
            <CardHead icon={CheckSquare} title="Up next" href="/view/task-planner" />
            <ul className="flex flex-col gap-3">
              {[
                ["Dentist", "Tomorrow, 10:30 am"],
                ["Submit the claim form", "Thursday"],
                ["Family lunch", "Friday, 1 pm"],
              ].map(([title, when]) => (
                <li key={title}>
                  <p className="text-[14px]">{title}</p>
                  <p className="text-[12.5px] text-ink-3">{when}</p>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
