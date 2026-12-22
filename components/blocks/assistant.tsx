"use client";

import { ListChecks, Paperclip, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { ActivityLine } from "@/components/ui/activity-line";
import { AppShell } from "@/components/ui/app-shell";
import { Button } from "@/components/ui/button";
import { ChatComposer, ChatMessage } from "@/components/ui/chat";
import { DraftCard } from "@/components/ui/draft-card";
import { FilePreviewList } from "@/components/ui/file-preview-list";
import { ModelPicker, type ModelGroup } from "@/components/ui/model-picker";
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
const SUGGESTIONS = ["What is left for today?", "Remind me to send the invoice", "Summarise my notes on the kitchen"];

type Message = { id: number; role: "user" | "assistant"; text: string; files?: string[]; draft?: "open" | "created" | "discarded" };

export default function Assistant() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [model, setModel] = useState("quick");
  const picker = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (messages.length) end.current?.scrollIntoView({ block: "end" });
  }, [messages.length, busy]);

  const say = (message: Omit<Message, "id">) => setMessages((all) => [...all, { ...message, id: all.length + 1 }]);
  const send = (words: string) => {
    if (busy) return;
    say({ role: "user", text: words, files: files.map((f) => f.name) });
    setText("");
    setFiles([]);
    setBusy(true);
    // Stands in for a request to your model.
    timer.current = setTimeout(() => {
      setBusy(false);
      if (/remind|task|invoice/i.test(words)) say({ role: "assistant", text: "I can add this to your tasks. Check it first:", draft: "open" });
      else say({ role: "assistant", text: "This is a sample reply. Connect a model and its answer shows here." });
    }, 900);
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
              {messages.map((m) => (
                <ChatMessage key={m.id} role={m.role}>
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
                </ChatMessage>
              ))}
              {busy && (
                <ActivityLine icon={<Search />} state="running">
                  Looking through your notes and tasks…
                </ActivityLine>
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
            disabled={busy}
            tools={
              <>
                <Button variant="ghost" size="icon" aria-label="Attach files" onClick={() => picker.current?.click()}>
                  <Paperclip aria-hidden className="size-4" />
                </Button>
                <ModelPicker groups={MODELS} value={model} onValueChange={setModel} onSetup={() => toast("Open your key settings here.")} />
              </>
            }
          />
        </div>
      </div>
    </AppShell>
  );
}
