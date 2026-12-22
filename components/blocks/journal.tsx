"use client";

import { useRef, useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { AudioPlayer } from "@/components/ui/audio-player";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { MonthCalendar } from "@/components/ui/month-calendar";
import { RecordButton } from "@/components/ui/record-button";
import { Tip } from "@/components/ui/tip";
import { toast } from "@/components/ui/toast";
import { streakOf } from "@/components/ui/week-strip";
import { useRecorder } from "@/hooks/use-recorder";
import { formatDateLong } from "@/lib/format";

const TODAY = "2026-12-22";
type Entry = { id: number; day: string; time: string; text?: string; clip?: string };
const START: Entry[] = [
  { id: 1, day: "2026-12-18", time: "9:40 pm", text: "Finished the lease papers. Slept early for once." },
  { id: 2, day: "2026-12-20", time: "8:15 pm", text: "Lunch with Meera. She is moving to Pune in March." },
  { id: 3, day: "2026-12-21", time: "7:05 am", text: "Walked to the lake before work. Cold, clear, nobody there." },
  { id: 4, day: "2026-12-21", time: "10:20 pm", text: "Long day. The invoice can wait until tomorrow." },
];

export default function Journal() {
  const [entries, setEntries] = useState(START);
  const [day, setDay] = useState("2026-12-21");
  const [text, setText] = useState("");
  const nextId = useRef(START.length + 1);
  const add = (entry: Pick<Entry, "text" | "clip">) => setEntries((all) => [...all, { ...entry, id: nextId.current++, day, time: "Just now" }]);
  const { recording, seconds, toggle } = useRecorder(
    (clip) => add({ clip: URL.createObjectURL(clip) }),
    (message) => toast.error(message),
  );

  const counts: Record<string, number> = {};
  for (const e of entries) counts[e.day] = (counts[e.day] ?? 0) + 1;
  const shown = entries.filter((e) => e.day === day);
  const streak = streakOf(Object.keys(counts), TODAY);

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/journal" width="workspace">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <section aria-label="Entries" className="min-w-0">
          <p className="text-[13.5px] text-ink-3">{day === TODAY ? "Today" : "Journal"}</p>
          <h1 className="mt-1 mb-6 font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">{formatDateLong(day)}</h1>
          {shown.length === 0 && <EmptyState className="py-10" title="Nothing written on this day." />}
          <ol className="flex flex-col gap-6">
            {shown.map((e) => (
              <li key={e.id}>
                <p className="mb-1 text-[12.5px] text-ink-3">{e.time}</p>
                {e.text && <p className="max-w-[62ch] text-[16px] leading-[1.7] whitespace-pre-line">{e.text}</p>}
                {e.clip && <AudioPlayer src={e.clip} label="Voice entry" />}
              </li>
            ))}
          </ol>
          <form
            className="mt-8 rounded-card bg-raised p-2 shadow-[inset_0_0_0_1px_var(--line-2)] focus-within:shadow-[inset_0_0_0_1px_var(--line-3)]"
            onSubmit={(e) => {
              e.preventDefault();
              if (!text.trim()) return;
              add({ text: text.trim() });
              setText("");
            }}
          >
            <textarea
              aria-label="New entry"
              placeholder="What happened?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="field-sizing-content min-h-20 w-full resize-none bg-transparent px-2 py-1.5 text-[15px] leading-relaxed outline-none placeholder:text-ink-4"
            />
            <div className="flex items-center justify-between gap-2">
              <RecordButton recording={recording} seconds={seconds} onToggle={toggle} label="Speak" />
              <Button type="submit" disabled={!text.trim()}>
                Save entry
              </Button>
            </div>
          </form>
        </section>
        <aside aria-label="Calendar" className="flex flex-col gap-4">
          <Card>
            <MonthCalendar value={day} onChange={setDay} today={TODAY} max={TODAY} counts={counts} noun={["entry", "entries"]} />
          </Card>
          <p className="text-[13.5px] text-ink-2">{streak > 1 ? `You’ve written ${streak} days in a row.` : "Write today and tomorrow to start a streak."}</p>
          <Tip today={TODAY} tips={["Pick a day with a dot to read what you wrote.", "Press Speak to keep an entry in your own voice."]} />
        </aside>
      </div>
    </AppShell>
  );
}
