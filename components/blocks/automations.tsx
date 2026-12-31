"use client";

import { Clock, Mail, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { AutomationRow, type AutomationRun } from "@/components/ui/automation-row";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { PageHeader } from "@/components/ui/page-header";
import { Select } from "@/components/ui/select";
import { Sheet } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { UsageMeter } from "@/components/ui/usage-meter";
import { useConfirm } from "@/components/ui/use-confirm";
import { timeLabel } from "@/lib/task-text";

const REPEATS = [
  { value: "daily", label: "Every day" },
  { value: "weekdays", label: "Every weekday" },
  { value: "weekly", label: "Every Friday" },
  { value: "monthly", label: "On the 1st of the month" },
];
const TIMES = ["07:00", "08:00", "09:00", "13:00", "17:00", "20:00"].map((t) => ({ value: t, label: timeLabel(t) }));
const READS = ["To-dos", "Calendar", "Notes", "Journal", "Inbox"];
const LIMIT = { running: 3, runs: 100 };

type Automation = { id: string; title: string; task: string; repeat: string; time: string; reads: string[]; email?: string; enabled: boolean; runs: AutomationRun[]; problem?: string };
const BLANK: Automation = { id: "", title: "", task: "", repeat: "weekdays", time: "08:00", reads: ["To-dos"], enabled: true, runs: [] };
const START: Automation[] = [
  {
    id: "brief",
    title: "Morning brief",
    task: "Tell me what matters today.",
    repeat: "weekdays",
    time: "08:00",
    reads: ["To-dos", "Calendar"],
    enabled: true,
    runs: [
      { id: "2", when: "Today, 8 am", summary: "Two things are due, one is late, and the dentist is at 4 pm.", href: "/view/assistant" },
      { id: "1", when: "Yesterday, 8 am", summary: "The calendar couldn’t be reached.", failed: true },
    ],
  },
  { id: "slipped", title: "What slipped this week", task: "List what I planned and didn’t finish.", repeat: "weekly", time: "17:00", reads: ["To-dos"], enabled: true, runs: [{ id: "1", when: "Friday, 5 pm", summary: "Three to-dos moved to next week. The invoice has moved twice.", href: "/view/note-editor" }] },
  { id: "bills", title: "File supplier bills", task: "Make a note of each bill.", repeat: "daily", time: "08:00", reads: ["Inbox"], email: "invoice", enabled: false, runs: [], problem: "Your mail is no longer connected. Connect it in Settings to carry on." },
];

const when = (a: Automation) => (a.email ? `When an email mentions “${a.email}”` : `${REPEATS.find((r) => r.value === a.repeat)?.label} at ${timeLabel(a.time)}`);

export default function Automations() {
  const [list, setList] = useState(START);
  const [draft, setDraft] = useState<Automation | null>(null);
  const [tried, setTried] = useState(false);
  const [running, setRunning] = useState<string | null>(null);
  const [used, setUsed] = useState(42);
  const { ask, dialog } = useConfirm();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const on = list.filter((a) => a.enabled).length;
  const full = on >= LIMIT.running;
  const change = (id: string, next: Partial<Automation>) => setList((all) => all.map((a) => (a.id === id ? { ...a, ...next } : a)));
  const open = (a: Automation) => {
    setTried(false);
    setDraft(a);
  };
  const save = () => {
    if (!draft) return;
    setTried(true);
    if (!draft.title.trim() || !draft.task.trim()) return;
    if (draft.id) change(draft.id, draft);
    else setList((all) => [...all, { ...draft, id: crypto.randomUUID(), enabled: !full }]);
    toast.success(draft.id ? "Saved." : full ? "Added, and paused. Pause another to start it." : "Set up.");
    setDraft(null);
  };
  const run = (a: Automation) => {
    setRunning(a.id);
    // Stands in for a request to your server.
    timer.current = setTimeout(() => {
      setRunning(null);
      setUsed((n) => n + 1);
      change(a.id, { runs: [{ id: crypto.randomUUID(), when: "Just now", summary: "This is a sample result.", href: "/view/assistant" }, ...a.runs] });
    }, 1200);
  };

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/automations" width="workspace">
      {dialog}
      <PageHeader
        title="Automations"
        description="Say what should happen, and when. It runs on time and leaves you the result."
        actions={
          <Button onClick={() => open(BLANK)}>
            <Plus aria-hidden className="size-4" /> New automation
          </Button>
        }
      />
      <div className="mb-[18px] grid gap-3 sm:grid-cols-2">
        <UsageMeter label="Running" value={on} max={LIMIT.running} note={full ? "Pause one to start another" : `Room for ${LIMIT.running - on} more`} />
        <UsageMeter label="Runs this month" value={used} max={LIMIT.runs} note="Starts again on 1 January" />
      </div>

      {list.length ? (
        <ul className="divide-y divide-line rounded-card bg-raised shadow-[inset_0_0_0_1px_var(--line)]">
          {list.map((a) => (
            <AutomationRow
              key={a.id}
              title={a.title}
              when={`${when(a)}${a.enabled ? "" : " · Paused"}`}
              reads={a.reads.join(", ")}
              icon={a.email ? <Mail /> : <Clock />}
              enabled={a.enabled}
              onEnabledChange={(enabled) => {
                if (enabled && a.problem) return void toast.error("Connect your mail in Settings first.");
                if (enabled && full) return void toast.error("Three are running already. Pause one first.");
                change(a.id, { enabled });
              }}
              running={running === a.id}
              onRun={() => (a.problem ? void toast.error("Connect your mail in Settings first.") : running ? undefined : run(a))}
              runs={a.runs}
              problem={a.problem}
              onEdit={() => open(a)}
              onDelete={async () => {
                if (await ask({ title: "Delete this automation?", description: `“${a.title}” stops for good. Results it already gave you stay.`, confirmLabel: "Delete automation", tone: "destructive" })) setList((all) => all.filter((x) => x.id !== a.id));
              }}
            />
          ))}
        </ul>
      ) : (
        <EmptyState title="Nothing runs by itself yet" description="Try a morning brief, or a look back every Friday." action={<Button onClick={() => open(BLANK)}>New automation</Button>} />
      )}

      <Sheet open={!!draft} onOpenChange={(o) => !o && setDraft(null)} title={draft?.id ? "Change automation" : "New automation"}>
        {draft && (
          <form
            className="flex flex-col gap-4"
            onSubmit={(e) => {
              e.preventDefault();
              save();
            }}
          >
            <Field label="Name" error={tried && !draft.title.trim() ? "Give it a name." : undefined}>
              <Input value={draft.title} maxLength={120} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
            </Field>
            <Field label="What should happen?" error={tried && !draft.task.trim() ? "Say what it should do." : undefined}>
              <Textarea value={draft.task} maxLength={2000} placeholder="Tell me what matters today" onChange={(e) => setDraft({ ...draft, task: e.target.value })} />
            </Field>
            {draft.email !== undefined ? (
              <Field label="When an email mentions">
                <Input value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
              </Field>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Field label="Repeats">
                  <Select value={draft.repeat} onValueChange={(repeat) => setDraft({ ...draft, repeat })} options={REPEATS} />
                </Field>
                <Field label="Time">
                  <Select value={draft.time} onValueChange={(time) => setDraft({ ...draft, time })} options={TIMES} />
                </Field>
              </div>
            )}
            <FieldGroup title="What may it read?" description="Only these, and only while it runs." className="gap-2.5">
              {READS.map((r) => (
                <label key={r} className="flex items-center gap-2.5 text-[14px]">
                  <Checkbox checked={draft.reads.includes(r)} onChange={(e) => setDraft({ ...draft, reads: e.target.checked ? [...draft.reads, r] : draft.reads.filter((x) => x !== r) })} />
                  {r}
                </label>
              ))}
            </FieldGroup>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button type="submit">{draft.id ? "Save changes" : "Set it up"}</Button>
            </div>
          </form>
        )}
      </Sheet>
    </AppShell>
  );
}
