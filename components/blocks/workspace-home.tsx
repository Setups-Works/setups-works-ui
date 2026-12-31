"use client";

import { ArrowUpRight, Check, Eye, EyeOff, FileText, HeartPulse, ListChecks, MessageCircle, NotebookPen, SlidersHorizontal, Sparkles, type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Segmented } from "@/components/ui/choice";
import { DayAgenda, type AgendaItem } from "@/components/ui/day-agenda";
import { EmptyState } from "@/components/ui/empty-state";
import { QuickCapture, type CaptureMode } from "@/components/ui/quick-capture";
import { SortableList } from "@/components/ui/sortable-list";
import { toast } from "@/components/ui/toast";
import { streakOf, WeekStrip } from "@/components/ui/week-strip";
import { WhatsNew } from "@/components/ui/whats-new";
import { WidgetCard } from "@/components/ui/widget-card";
import { dayLabel } from "@/lib/task-text";

const TODAY = "2026-12-22";
const ITEMS: AgendaItem[] = [
  { id: "1", kind: "task", title: "Send the November invoice", day: "2026-12-20", href: "/view/task-planner" },
  { id: "2", kind: "event", title: "Call with the architect", day: TODAY, time: "09:30", done: true },
  { id: "3", kind: "event", title: "Dentist", day: TODAY, time: "16:00" },
  { id: "4", kind: "task", title: "Book train tickets", day: TODAY, href: "/view/task-planner" },
  { id: "5", kind: "task", title: "Water the plants", day: TODAY, done: true, href: "/view/task-planner" },
  { id: "6", kind: "task", title: "Submit the claim form", day: "2026-12-24", href: "/view/task-planner" },
  { id: "7", kind: "event", title: "Family lunch", day: "2026-12-25", time: "13:00" },
];
const WROTE = ["2026-12-18", "2026-12-20", "2026-12-21"];

const KIND = {
  note: { label: "Note", icon: FileText, tint: "at-blue" },
  chat: { label: "Chat", icon: MessageCircle, tint: "at-green" },
  journal: { label: "Journal", icon: NotebookPen, tint: "at-violet" },
} as const;
const RECENT = [
  { kind: "note", title: "Kitchen renovation", when: "2 hours ago" },
  { kind: "chat", title: "Trip ideas for January", when: "Yesterday" },
  { kind: "journal", title: "A slow, good Monday", when: "Yesterday" },
  { kind: "note", title: "Books to read", when: "Sunday" },
] as const;

type Mode = "task" | "journal" | "ask";
const modes = (day: string): CaptureMode<Mode>[] => [
  { value: "task", label: "To-do", icon: <ListChecks />, placeholder: day === TODAY ? "Add a to-do…" : `Add a to-do for ${dayLabel(day, TODAY)}…`, submitLabel: "Add to-do" },
  { value: "journal", label: "Journal", icon: <NotebookPen />, placeholder: "How is today going?", submitLabel: "Save entry", maxLength: 50000 },
  { value: "ask", label: "Ask", icon: <Sparkles />, placeholder: "Ask anything…", submitLabel: "Ask", maxLength: 500 },
];

type CardId = "day" | "recent" | "journal" | "health";
type Column = "main" | "side";
const NAMES: Record<CardId, string> = { day: "Your day", recent: "Jump back in", journal: "Journal", health: "Health" };

function CardHead({ icon: Icon, title, meta, href }: { icon: LucideIcon; title: string; meta?: string; href: string }) {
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
  const [items, setItems] = useState(ITEMS);
  const [day, setDay] = useState(TODAY);
  const [mode, setMode] = useState<Mode>("task");
  const [filter, setFilter] = useState("all");
  const [wrote, setWrote] = useState(WROTE);
  const [editing, setEditing] = useState(false);
  const [layout, setLayout] = useState<Record<Column, CardId[]>>({ main: ["day", "recent"], side: ["journal", "health"] });
  const [hidden, setHidden] = useState<CardId[]>([]);
  const bar = useRef<HTMLInputElement>(null);
  const recent = RECENT.filter((r) => filter === "all" || r.kind === filter);
  const capture = (next: Mode) => {
    setMode(next);
    bar.current?.focus();
  };

  const cards: Record<CardId, React.ReactNode> = {
    day: (
      <Card>
        <DayAgenda
          items={items}
          today={TODAY}
          day={day}
          onDayChange={setDay}
          onDoneChange={(id, done) => setItems((all) => all.map((i) => (i.id === id ? { ...i, done } : i)))}
          onAdd={() => capture("task")}
          action={
            <Button variant="link" asChild>
              <a href="/view/task-planner">All to-dos</a>
            </Button>
          }
        />
      </Card>
    ),
    recent: (
      <Card>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-3">
          <h2 className="text-[15px] font-semibold">Jump back in</h2>
          <Segmented
            aria-label="Show"
            value={filter}
            onValueChange={setFilter}
            options={[
              { value: "all", label: "All" },
              { value: "note", label: "Notes" },
              { value: "chat", label: "Chats" },
              { value: "journal", label: "Journal" },
            ]}
          />
        </div>
        <ul>
          {recent.map((r) => {
            const { label, icon: Icon, tint } = KIND[r.kind];
            return (
              <li key={r.title}>
                <a href="#open" className="-mx-2 flex items-center gap-3 rounded-ctl px-2 py-2 hover:bg-hover">
                  <span aria-hidden className={`${tint} tint grid size-8 shrink-0 place-items-center rounded-tab`}>
                    <Icon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px]">{r.title}</span>
                    <span className="block text-[12.5px] text-ink-3">{label}</span>
                  </span>
                  <span className="shrink-0 text-[12.5px] text-ink-3">{r.when}</span>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
          <Button variant="outline" asChild>
            <a href="/view/note-editor">New note</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/view/assistant">New chat</a>
          </Button>
        </div>
      </Card>
    ),
    journal: (
      <Card>
        <CardHead icon={NotebookPen} title="Journal" meta={`${streakOf(wrote, TODAY)} days in a row`} href="/view/journal" />
        <WeekStrip marked={wrote} today={TODAY} markedLabel="entry written" />
        <Button variant="outline" className="mt-4 w-full" onClick={() => capture("journal")}>
          {wrote.includes(TODAY) ? "Add more" : "Write today"}
        </Button>
      </Card>
    ),
    health: (
      <Card>
        <CardHead icon={HeartPulse} title="Health" meta="today" href="/view/health" />
        <dl className="grid grid-cols-2 gap-3">
          {[
            ["Steps", "7,412"],
            ["Sleep", "6 h 53 min"],
          ].map(([name, value]) => (
            <div key={name}>
              <dt className="text-[12.5px] text-ink-3">{name}</dt>
              <dd className="font-display text-[22px] leading-tight font-semibold tracking-[-0.02em] tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    ),
  };
  const columns: Column[] = ["main", "side"];

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/workspace-home" width="workspace" actions={<Avatar name="Asha Raman" size="sm" />}>
      <header className="mb-4">
        <div className="flex items-end gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[14px] text-ink-3">Tuesday, 22 December</p>
            <h1 className="mt-1 font-display text-[clamp(27px,3.6vw,38px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">Good morning, Asha</h1>
          </div>
          <Button variant={editing ? "default" : "outline"} aria-pressed={editing} onClick={() => setEditing(!editing)}>
            {editing ? <Check aria-hidden className="size-3.5" /> : <SlidersHorizontal aria-hidden className="size-3.5" />}
            {editing ? "Done" : "Edit Home"}
          </Button>
        </div>
        {!editing && (
          <QuickCapture
            ref={bar}
            className="mt-5"
            modes={modes(day)}
            mode={mode}
            onModeChange={setMode}
            onSubmit={(text, as) => {
              if (as === "ask") return void toast("Your question opens in the assistant.");
              if (as === "journal") {
                setWrote((all) => [...new Set([...all, TODAY])]);
                return "Saved to today’s journal.";
              }
              setItems((all) => [...all, { id: String(all.length + 1), kind: "task", title: text, day, href: "/view/task-planner" }]);
              const name = dayLabel(day, TODAY);
              return `Added to ${name === "Today" || name === "Tomorrow" ? name.toLowerCase() : name}.`;
            }}
          />
        )}
      </header>

      {editing ? (
        <section aria-label="Edit Home">
          <p className="mb-3 text-[14px] text-ink-2">Drag a card to move it, or hide what you don’t use.</p>
          <div className="grid gap-[18px] min-[900px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
            {columns.map((c) => (
              <SortableList key={c} className="gap-2 [&>li]:min-h-13 [&>li]:bg-raised [&>li]:px-2 [&>li]:shadow-[inset_0_0_0_1px_var(--line)]" items={layout[c]} getId={(id) => id} getLabel={(id) => NAMES[id]} onReorder={(ids) => setLayout((l) => ({ ...l, [c]: ids }))}>
                {(id) => {
                  const off = hidden.includes(id);
                  return (
                    <span className="flex items-center justify-between gap-2">
                      <span className={`text-[14px] font-medium ${off ? "text-ink-3" : ""}`}>{NAMES[id]}</span>
                      <Button variant="ghost" aria-pressed={!off} aria-label={`Show ${NAMES[id]}`} onClick={() => setHidden((h) => (off ? h.filter((x) => x !== id) : [...h, id]))}>
                        {off ? <EyeOff aria-hidden className="size-3.5" /> : <Eye aria-hidden className="size-3.5" />} {off ? "Hidden" : "Shown"}
                      </Button>
                    </span>
                  );
                }}
              </SortableList>
            ))}
          </div>
        </section>
      ) : (
        <>
          <WhatsNew
            id="workspace-home"
            className="mb-3"
            allHref="#changes"
            slides={[
              {
                title: "Make your own widgets",
                body: "Say what you want to keep an eye on. It stays up to date here and on your phone.",
                art: <WidgetCard title="Goa" tint="amber" size="small" blocks={[{ id: "days", lines: [{ id: "d", title: "12 days", detail: "3 January", big: true }] }]} />,
                action: { label: "Make a widget", href: "/view/widgets-board" },
              },
              {
                title: "Hand over what repeats",
                body: "Say what should happen and when. It runs on time and leaves you the result.",
                art: <p className="rounded-card bg-raised px-4 py-3 text-[14px] shadow-[inset_0_0_0_1px_var(--line)]">Every Friday at 5 pm, tell me what slipped.</p>,
                action: { label: "Set one up", href: "/view/automations" },
              },
            ]}
          />
          {hidden.length === Object.keys(NAMES).length ? (
            <EmptyState
              title="Home is empty"
              description="Every card is hidden. Choose the ones you want to see."
              action={
                <Button variant="outline" onClick={() => setEditing(true)}>
                  Edit Home
                </Button>
              }
            />
          ) : (
            <div className="grid gap-[18px] min-[900px]:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
              {columns.map((c) => (
                <div key={c} className="flex min-w-0 flex-col gap-[18px]">
                  {layout[c]
                    .filter((id) => !hidden.includes(id))
                    .map((id) => (
                      <div key={id}>{cards[id]}</div>
                    ))}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </AppShell>
  );
}
