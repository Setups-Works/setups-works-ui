"use client";

import { ArrowLeft, Ellipsis, Pin, Plus, Share2, Trash2 } from "lucide-react";
import { useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { SaveStatus } from "@/components/ui/save-status";
import { SearchInput } from "@/components/ui/search-input";
import { ShareDialog } from "@/components/ui/share-dialog";
import { useConfirm } from "@/components/ui/use-confirm";
import { useAutosave } from "@/hooks/use-autosave";
import { cn } from "@/lib/utils";

type Note = { id: number; title: string; body: string; when: string; pinned?: boolean; url: string | null };
const START: Note[] = [
  { id: 1, title: "Kitchen renovation", when: "2 hours ago", pinned: true, url: null, body: "Tiles: two quotes in, one to come.\nThe plumber can start on 6 January if the sink is here by then.\n\nStill to decide\n– Open shelf or cupboard above the counter\n– Where the bin goes" },
  { id: 2, title: "Books to read", when: "Yesterday", url: null, body: "The Remains of the Day\nA Fine Balance\nPiranesi" },
  { id: 3, title: "Meeting with the bank", when: "18 Dec", url: null, body: "They need three years of statements and the lease.\nAsk about the part-payment charge." },
];

export default function NoteEditor() {
  const [notes, setNotes] = useState(START);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<number | null>(1);
  const [reading, setReading] = useState(false); // on a phone: the note instead of the list
  const { ask, dialog } = useConfirm();
  const note = notes.find((n) => n.id === openId);
  const shown = notes.filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));
  const change = (id: number, to: Partial<Note>) => setNotes((all) => all.map((n) => (n.id === id ? { ...n, ...to } : n)));

  const add = () => {
    const id = Math.max(0, ...notes.map((n) => n.id)) + 1;
    setNotes([{ id, title: "", body: "", when: "Just now", url: null }, ...notes]);
    setQuery("");
    setOpenId(id);
    setReading(true);
  };
  const remove = async (n: Note) => {
    if (!(await ask({ title: `Delete ${n.title || "this note"}?`, description: "You can’t undo this.", confirmLabel: "Delete note", tone: "destructive" }))) return;
    setNotes((all) => all.filter((x) => x.id !== n.id));
    setOpenId(null);
    setReading(false);
  };

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/note-editor" width="full" defaultExpanded={false}>
      <h1 className="sr-only">Notes</h1>
      <div className="grid gap-6 md:grid-cols-[260px_minmax(0,1fr)]">
        <section aria-label="All notes" className={cn("flex min-w-0 flex-col gap-3", reading && "max-md:hidden")}>
          <div className="flex gap-2">
            <SearchInput value={query} onChange={setQuery} label="Search notes" placeholder="Search notes" className="min-w-0 flex-1 sm:w-auto" />
            <Button variant="outline" size="icon" aria-label="New note" className="size-9" onClick={add}>
              <Plus aria-hidden className="size-4" />
            </Button>
          </div>
          {shown.length === 0 && <EmptyState title={notes.length ? "No note matches." : "No notes yet."} />}
          <ul className="flex flex-col gap-px">
            {shown.map((n) => (
              <li key={n.id}>
                <button
                  type="button"
                  aria-current={n.id === openId || undefined}
                  onClick={() => {
                    setOpenId(n.id);
                    setReading(true);
                  }}
                  className={cn("w-full rounded-ctl px-3 py-2 text-left hover:bg-hover", n.id === openId && "bg-hover")}
                >
                  <span className="flex items-center gap-1.5 text-[14px] font-medium">
                    <span className="truncate">{n.title || "Untitled"}</span>
                    {n.pinned && <Pin aria-label="Pinned" className="size-3 shrink-0 text-ink-3" />}
                  </span>
                  <span className="block truncate text-[12.5px] text-ink-3">
                    {n.when} · {n.body.split("\n")[0] || "Empty"}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
        <section aria-label="Note" className={cn("min-w-0 md:border-l md:border-line md:pl-6", !reading && "max-md:hidden")}>
          {note ? <Editor key={note.id} note={note} onChange={(to) => change(note.id, to)} onDelete={() => remove(note)} onBack={() => setReading(false)} /> : <EmptyState className="py-24" title="Pick a note, or start one." action={<Button onClick={add}>New note</Button>} />}
        </section>
      </div>
      {dialog}
    </AppShell>
  );
}

// Stands in for your request. It gets the text as it was when typing stopped.
const saveNote = (_text: string) => new Promise((done) => setTimeout(done, 500));

function Editor({ note, onChange, onDelete, onBack }: { note: Note; onChange: (to: Partial<Note>) => void; onDelete: () => void; onBack: () => void }) {
  const [sharing, setSharing] = useState(false);
  const state = useAutosave(`${note.title}\n${note.body}`, saveNote);
  return (
    <div className="mx-auto max-w-[720px]">
      <div className="mb-5 flex items-center gap-1">
        <Button variant="ghost" size="icon" aria-label="All notes" className="md:hidden" onClick={onBack}>
          <ArrowLeft aria-hidden className="size-4" />
        </Button>
        <SaveStatus state={state} />
        <Button variant="ghost" className="ml-auto" onClick={() => setSharing(true)}>
          <Share2 aria-hidden className="size-4" /> {note.url ? "Shared" : "Share"}
        </Button>
        <Menu>
          <MenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Note actions">
              <Ellipsis aria-hidden className="size-4" />
            </Button>
          </MenuTrigger>
          <MenuContent>
            <MenuItem onSelect={() => onChange({ pinned: !note.pinned })}>
              <Pin aria-hidden className="size-4 text-ink-3" /> {note.pinned ? "Unpin" : "Pin"}
            </MenuItem>
            <MenuSeparator />
            <MenuItem tone="critical" onSelect={onDelete}>
              <Trash2 aria-hidden className="size-4" /> Delete
            </MenuItem>
          </MenuContent>
        </Menu>
      </div>
      <input
        value={note.title}
        aria-label="Title"
        placeholder="Untitled"
        onChange={(e) => onChange({ title: e.target.value, when: "Just now" })}
        className="w-full bg-transparent font-display text-[clamp(24px,3vw,30px)] font-semibold tracking-[-0.022em] outline-none placeholder:text-ink-4"
      />
      <textarea
        value={note.body}
        aria-label="Note text"
        placeholder="Start writing"
        onChange={(e) => onChange({ body: e.target.value, when: "Just now" })}
        className="mt-3 field-sizing-content min-h-[320px] w-full resize-none bg-transparent text-[16px] leading-[1.7] outline-none placeholder:text-ink-4"
      />
      <ShareDialog
        open={sharing}
        onOpenChange={setSharing}
        title="Share note"
        noun="this note"
        detail="They can read it, not change it."
        url={note.url}
        onToggle={(on) => onChange({ url: on ? `https://example.com/s/${note.id}` : null })}
      />
    </div>
  );
}
