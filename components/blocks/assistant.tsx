"use client";

import { CalendarDays, Lightbulb, ListChecks, Mail, Paperclip, Search, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Button } from "@/components/ui/button";
import { ChatComposer, ChatMessage } from "@/components/ui/chat";
import { ConnectorsMenu, type ConnectorService } from "@/components/ui/connectors-menu";
import { DraftCard } from "@/components/ui/draft-card";
import { FilePreviewList } from "@/components/ui/file-preview-list";
import { FollowUps } from "@/components/ui/follow-ups";
import { InlineEditor } from "@/components/ui/inline-editor";
import { ItemGroup, ItemRow } from "@/components/ui/item-group";
import { ModelPicker, type ModelGroup } from "@/components/ui/model-picker";
import { ReplyActions } from "@/components/ui/reply-actions";
import { ReplyOptions, type ReplyMode } from "@/components/ui/reply-options";
import { ResearchSteps, type ResearchStep } from "@/components/ui/research-steps";
import { Sources, type Source } from "@/components/ui/sources";
import { Thinking } from "@/components/ui/thinking";
import { toast } from "@/components/ui/toast";

const MODELS: ModelGroup[] = [
  {
    label: "Included",
    models: [
      { id: "quick", label: "Quick", note: "Short answers, straight away" },
      { id: "careful", label: "Careful", note: "Takes longer, for harder questions" },
    ],
  },
  { label: "Your own key", models: [{ id: "own", label: "Another provider", note: "Billed to your account", setup: "Add key" }] },
];
const MODES: ReplyMode[] = [
  { value: "quick", label: "Quick", note: "Fast answers for everyday questions", icon: <Zap /> },
  { value: "think", label: "Think longer", note: "Works through harder questions first", icon: <Lightbulb /> },
  { value: "research", label: "Research", note: "Reads several pages and writes a report", icon: <Search />, needsWeb: true },
];
const WAITING: Record<string, string> = { quick: "Thinking…", think: "Thinking it through…" };
const APPS: ConnectorService[] = [
  {
    id: "office",
    label: "Office account",
    note: "One sign-in adds both",
    icon: <Mail />,
    apps: [
      { id: "mail", label: "Mail", icon: <Mail />, connected: true },
      { id: "calendar", label: "Calendar", icon: <CalendarDays />, connected: true },
    ],
  },
];
const SUGGESTIONS = ["What is left for today?", "Remind me to send the invoice", "Look up when to repot a fern"];
const STEPS: ResearchStep[] = [
  { kind: "search", text: "when to repot a fern" },
  { kind: "read", text: "example.org" },
  { kind: "read", text: "garden.example.net" },
];
const SOURCES: Source[] = [
  { title: "Repotting ferns, step by step", url: "https://example.org/ferns" },
  { title: "Choosing a pot with good drainage", url: "https://garden.example.net/pots" },
];
const TASKS = [
  { title: "Send the November invoice", detail: "Overdue, 20 Dec" },
  { title: "Book train tickets", detail: "Today" },
];

type Reply = { text: string; draft?: "open" | "created" | "discarded"; items?: boolean; sources?: boolean; next?: string[] };
type Message = Reply & { id: number; role: "user" | "assistant"; files?: string[] };

/** Stands in for your model. */
function sampleReply(words: string, research: boolean): Reply {
  if (/remind|invoice/i.test(words)) return { text: "I can add this to your tasks. Check it first:", draft: "open" };
  if (research) return { text: "Early spring is best, when new fronds start to show. Go one pot size up, and water it well the day before.", sources: true, next: ["Which soil should I use?", "Remind me in March"] };
  if (/today|left|task/i.test(words)) return { text: "Two things are left:", items: true, next: ["Remind me to send the invoice", "What about tomorrow?"] };
  return { text: "This is a sample reply. Connect a model and its answer shows here.", next: ["What is left for today?"] };
}

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  /** The answer on its way, and how far its look on the web has come. */
  const [busy, setBusy] = useState<{ research: boolean; steps: number } | null>(null);
  const [editing, setEditing] = useState(false);
  const [model, setModel] = useState("quick");
  const [mode, setMode] = useState("quick");
  const [web, setWeb] = useState(true);
  const [apps, setApps] = useState<string[]>([]);
  const picker = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (messages.length) end.current?.scrollIntoView({ block: "end" });
  }, [messages.length, busy]);

  const last = messages.at(-1);
  const lastAsked = messages.findLast((m) => m.role === "user");

  /** Answers the last message of `thread`. */
  const answer = (thread: Message[]) => {
    const words = thread.at(-1)?.text ?? "";
    const research = mode === "research" || (web && /look up|search/i.test(words));
    setMessages(thread);
    setEditing(false);
    const step = (n: number) => {
      setBusy({ research, steps: n });
      timer.current = setTimeout(
        () => {
          if (research && n < STEPS.length) return step(n + 1);
          setBusy(null);
          setMessages([...thread, { ...sampleReply(words, research), id: thread.length + 1, role: "assistant" }]);
        },
        research ? 700 : 900,
      );
    };
    step(research ? 1 : 0);
  };
  const send = (words: string) => {
    if (busy) return;
    answer([...messages, { id: messages.length + 1, role: "user", text: words, files: files.map((f) => f.name) }]);
    setText("");
    setFiles([]);
  };
  const upTo = (id: number) => messages.filter((m) => m.id <= id);
  const stop = () => {
    clearTimeout(timer.current);
    setBusy(null);
  };
  const settle = (id: number, draft: "created" | "discarded") => setMessages((all) => all.map((m) => (m.id === id ? { ...m, draft } : m)));

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/assistant" width="workspace" defaultExpanded={false}>
      <div className="mx-auto flex min-h-[calc(100dvh-9rem)] max-w-[720px] flex-col">
        {messages.length === 0 ? (
          <div className="my-auto py-10">
            <h1 className="font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">What can I help with?</h1>
            <ul className="mt-5 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <li key={s}>
                  <Button variant="outline" onClick={() => send(s)}>
                    {s}
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <>
            <h1 className="sr-only">Assistant</h1>
            <div role="log" aria-label="Conversation" className="flex flex-1 flex-col gap-6 pb-8">
              {messages.map((m) =>
                editing && m === lastAsked ? (
                  <InlineEditor key={m.id} className="ml-auto max-w-[80%]" label="Edit your message" initial={m.text} saveLabel="Send again" enterSaves onCancel={() => setEditing(false)} onSave={(words) => answer([...messages.filter((x) => x.id < m.id), { ...m, text: words }])} />
                ) : (
                  <div key={m.id} className="flex flex-col gap-1.5">
                    <ChatMessage role={m.role}>
                      <p className="whitespace-pre-line [overflow-wrap:anywhere]">{m.text}</p>
                      {!!m.files?.length && <p className="text-[12.5px] opacity-80">With {m.files.join(", ")}</p>}
                      {m.draft === "discarded" && <p className="text-[13px] text-ink-3">Draft discarded.</p>}
                      {(m.draft === "open" || m.draft === "created") && (
                        <DraftCard
                          className="max-w-[440px]"
                          icon={<ListChecks />}
                          kind="Task"
                          title="Send the November invoice"
                          facts={["Due today", "High priority"]}
                          confirmLabel="Create task"
                          onConfirm={() => settle(m.id, "created")}
                          onDiscard={() => settle(m.id, "discarded")}
                          done={
                            m.draft === "created" && (
                              <Button variant="outline" asChild>
                                <a href="/view/task-planner">Open tasks</a>
                              </Button>
                            )
                          }
                        />
                      )}
                      {m.items && (
                        <ItemGroup className="max-w-[440px]" icon={<ListChecks />} title="Due today" open={{ label: "Open tasks", href: "/view/task-planner" }}>
                          {TASKS.map((t) => (
                            <ItemRow key={t.title} {...t} href="/view/task-planner" />
                          ))}
                        </ItemGroup>
                      )}
                      {m.sources && <Sources sources={SOURCES} />}
                    </ChatMessage>
                    {m.role === "assistant" && !m.draft && <ReplyActions text={m.text} onSaveNote={async () => true} onRedo={m === last && !busy && lastAsked ? () => answer(upTo(lastAsked.id)) : undefined} onBranch={() => void toast("A sub chat opens here.")} />}
                    {m === last && !busy && m.next && <FollowUps items={m.next} onPick={send} />}
                    {m === lastAsked && !busy && (
                      <Button variant="ghost" size="sm" className="self-end" onClick={() => setEditing(true)}>
                        Edit
                      </Button>
                    )}
                  </div>
                ),
              )}
              {busy && (
                <ChatMessage role="assistant" busy>
                  {busy.research ? <ResearchSteps steps={STEPS.slice(0, busy.steps)} /> : <Thinking>{WAITING[mode]}</Thinking>}
                </ChatMessage>
              )}
              <div ref={end} className="scroll-mb-40" />
            </div>
          </>
        )}
        <div className="sticky bottom-0 bg-paper pt-2 pb-4">
          {files.length > 0 && (
            <div className="mb-2">
              <FilePreviewList files={files} onRemove={(at) => setFiles((all) => all.filter((_, i) => i !== at))} />
            </div>
          )}
          <input
            ref={picker}
            type="file"
            multiple
            hidden
            onChange={(e) => {
              const picked = [...(e.target.files ?? [])];
              setFiles((all) => [...all, ...picked]);
              e.target.value = ""; // so the same file can be picked again
            }}
          />
          <ChatComposer
            value={text}
            onChange={setText}
            onSubmit={() => send(text.trim())}
            disabled={!!busy}
            onStop={busy ? stop : undefined}
            tools={
              <>
                <Button variant="ghost" size="icon" aria-label="Attach files" onClick={() => picker.current?.click()}>
                  <Paperclip aria-hidden className="size-4" />
                </Button>
                <ReplyOptions modes={MODES} value={mode} onValueChange={setMode} web={web} onWebChange={setWeb} />
                <ConnectorsMenu services={APPS} picked={apps} onPickedChange={setApps} onConnect={() => toast("The sign-in opens here.")} manageHref="/view/settings" />
                <ModelPicker groups={MODELS} value={model} onValueChange={setModel} onSetup={() => toast("Open your key settings here.")} />
              </>
            }
          />
        </div>
      </div>
    </AppShell>
  );
}
