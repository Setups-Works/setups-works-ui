"use client";

import { AudioLines, Ellipsis, File, FileText, Image as ImageIcon } from "lucide-react";
import { useState } from "react";
import { workspaceNav } from "@/components/blocks/workspace-nav";
import { AppShell } from "@/components/ui/app-shell";
import type { Tint } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Segmented } from "@/components/ui/choice";
import { EmptyState } from "@/components/ui/empty-state";
import { FilterPills } from "@/components/ui/filter-pills";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { PageHeader } from "@/components/ui/page-header";
import { SearchInput } from "@/components/ui/search-input";
import { Select } from "@/components/ui/select";
import { Sheet } from "@/components/ui/sheet";
import { toast } from "@/components/ui/toast";
import { useConfirm, usePrompt } from "@/components/ui/use-confirm";
import { formatDate, formatFileSize } from "@/lib/format";

type Kind = "image" | "document" | "audio" | "other";
type LibraryFile = { id: string; name: string; kind: Kind; size: number; added: string; from: { label: string; href: string } };

const KINDS: Record<Kind, { label: string; plural: string; icon: typeof File; tint: Tint }> = {
  image: { label: "Image", plural: "Images", icon: ImageIcon, tint: "blue" },
  document: { label: "Document", plural: "Documents", icon: FileText, tint: "amber" },
  audio: { label: "Audio", plural: "Audio", icon: AudioLines, tint: "violet" },
  other: { label: "File", plural: "Other", icon: File, tint: "slate" },
};
const NOTE = { label: "Note: Kitchen renovation", href: "/view/note-editor" };
const CHAT = { label: "Chat: Trip ideas for January", href: "/view/assistant" };
const JOURNAL = { label: "Journal: 21 Dec", href: "/view/journal" };
const FILES: LibraryFile[] = [
  { id: "1", name: "Tile samples.jpg", kind: "image", size: 2_400_000, added: "2026-12-22", from: NOTE },
  { id: "2", name: "Quote from the carpenter.pdf", kind: "document", size: 184_000, added: "2026-12-21", from: NOTE },
  { id: "3", name: "Evening walk.m4a", kind: "audio", size: 940_000, added: "2026-12-21", from: JOURNAL },
  { id: "4", name: "Beach map.png", kind: "image", size: 1_100_000, added: "2026-12-19", from: CHAT },
  { id: "5", name: "Train times.pdf", kind: "document", size: 96_000, added: "2026-12-19", from: CHAT },
  { id: "6", name: "Floor plan.zip", kind: "other", size: 7_800_000, added: "2026-12-12", from: NOTE },
];
const SORTS = {
  newest: { label: "Newest first", by: (a: LibraryFile, b: LibraryFile) => b.added.localeCompare(a.added) },
  name: { label: "Name", by: (a: LibraryFile, b: LibraryFile) => a.name.localeCompare(b.name) },
  size: { label: "Largest first", by: (a: LibraryFile, b: LibraryFile) => b.size - a.size },
};

/** Show a real thumbnail here when the file is an image. */
function Thumb({ kind, className }: { kind: Kind; className: string }) {
  const { icon: Icon, tint } = KINDS[kind];
  return (
    <span aria-hidden className={`at-${tint} grid shrink-0 place-items-center bg-(--ab) text-(--abf) ${className}`}>
      <Icon />
    </span>
  );
}

export default function Library() {
  const [files, setFiles] = useState(FILES);
  const [view, setView] = useState("gallery");
  const [kind, setKind] = useState<Kind | "all">("all");
  const [sort, setSort] = useState("newest");
  const [q, setQ] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const { ask, dialog } = useConfirm();
  const { prompt, dialog: promptDialog } = usePrompt();
  const shown = files.filter((f) => (kind === "all" || f.kind === kind) && `${f.name} ${f.from.label}`.toLowerCase().includes(q.trim().toLowerCase())).sort(SORTS[sort as keyof typeof SORTS].by);
  const open = files.find((f) => f.id === openId);

  const download = () => toast("The download starts here.");
  const rename = async (f: LibraryFile) => {
    const name = await prompt({ title: "Rename file", label: "File name", initial: f.name, confirmLabel: "Rename" });
    if (name) setFiles((all) => all.map((x) => (x.id === f.id ? { ...x, name } : x)));
  };
  const remove = async (f: LibraryFile) => {
    if (!(await ask({ title: "Delete this file?", description: `“${f.name}” will be deleted for good. This can’t be undone.`, confirmLabel: "Delete file", tone: "destructive" }))) return;
    setOpenId(null);
    setFiles((all) => all.filter((x) => x.id !== f.id));
  };
  const menu = (f: LibraryFile, className?: string) => (
    <Menu>
      <MenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label={`Options for ${f.name}`} className={className}>
          <Ellipsis aria-hidden className="size-4" />
        </Button>
      </MenuTrigger>
      <MenuContent>
        <MenuItem onSelect={download}>Download</MenuItem>
        <MenuItem onSelect={() => void rename(f)}>Rename</MenuItem>
        <MenuSeparator />
        <MenuItem tone="critical" onSelect={() => void remove(f)}>
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );

  return (
    <AppShell brand="Workspace" nav={workspaceNav} current="/view/library" width="workspace">
      {dialog}
      {promptDialog}
      <PageHeader title="Library" description={files.length ? `${files.length} ${files.length === 1 ? "file" : "files"} · ${formatFileSize(files.reduce((sum, f) => sum + f.size, 0))}` : "Every file you’ve attached, in one place."} />
      <div className="flex flex-wrap items-center gap-2">
        <Segmented
          aria-label="Layout"
          value={view}
          onValueChange={setView}
          options={[
            { value: "gallery", label: "Gallery" },
            { value: "list", label: "List" },
          ]}
        />
        <div className="ml-auto flex min-w-0 flex-1 justify-end gap-2 max-sm:ml-0 max-sm:basis-full">
          <SearchInput value={q} onChange={setQ} placeholder="Search files" label="Search files" />
          <div className="w-[150px] shrink-0">
            <Select aria-label="Sort by" value={sort} onValueChange={setSort} options={Object.entries(SORTS).map(([value, s]) => ({ value, label: s.label }))} />
          </div>
        </div>
      </div>
      <FilterPills className="mt-3 mb-4" label="File type" value={kind} onValueChange={setKind} options={[{ value: "all", label: "All" }, ...(Object.keys(KINDS) as Kind[]).map((k) => ({ value: k, label: KINDS[k].plural }))]} />

      {shown.length === 0 ? (
        files.length ? (
          <EmptyState
            title="No matching files"
            description="Nothing matches that search or file type."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setKind("all");
                  setQ("");
                }}
              >
                Show all files
              </Button>
            }
          />
        ) : (
          <EmptyState
            title="No files yet"
            description="Attach a file to a note, a journal entry or a chat and it shows up here."
            action={
              <Button asChild>
                <a href="/view/note-editor">Go to notes</a>
              </Button>
            }
          />
        )
      ) : view === "gallery" ? (
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,200px),1fr))] gap-4">
          {shown.map((f) => (
            <li key={f.id} className="relative overflow-hidden rounded-card bg-raised">
              <button type="button" onClick={() => setOpenId(f.id)} className="block w-full text-left hover:bg-hover">
                <Thumb kind={f.kind} className="h-[140px] w-full [&_svg]:size-7" />
                <span className="block p-3">
                  <span className="block truncate pr-8 text-[14px] font-medium">{f.name}</span>
                  <span className="mt-0.5 block truncate text-[12.5px] text-ink-3">
                    {formatFileSize(f.size)} · {formatDate(f.added)}
                  </span>
                  <span className="mt-0.5 block truncate text-[12.5px] text-ink-3">{f.from.label}</span>
                </span>
              </button>
              {menu(f, "absolute top-[146px] right-1.5")}
              <span aria-hidden className="pointer-events-none absolute inset-0 rounded-card shadow-[inset_0_0_0_1px_var(--line)]" />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="divide-y divide-line">
          {shown.map((f) => (
            <li key={f.id} className="flex items-center gap-1 hover:bg-hover">
              <button type="button" onClick={() => setOpenId(f.id)} className="flex min-w-0 flex-1 items-center gap-3 py-2 text-left">
                <Thumb kind={f.kind} className="size-9 rounded-ctl [&_svg]:size-4" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[14px]">{f.name}</span>
                  <span className="block truncate text-[12.5px] text-ink-3">{f.from.label}</span>
                </span>
                <span className="w-20 shrink-0 text-right text-[12.5px] text-ink-3 tabular-nums">{formatFileSize(f.size)}</span>
                <span className="w-24 shrink-0 text-right text-[12.5px] text-ink-3 tabular-nums max-sm:hidden">{formatDate(f.added)}</span>
              </button>
              {menu(f)}
            </li>
          ))}
        </ul>
      )}

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpenId(null)} title={open?.name ?? "File"}>
        {open && (
          <div className="flex flex-col gap-4">
            <Thumb kind={open.kind} className="h-[220px] w-full rounded-card [&_svg]:size-9" />
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={download}>
                Download
              </Button>
              <Button variant="ghost" onClick={() => void rename(open)}>
                Rename
              </Button>
              <Button variant="ghost" className="text-critical hover:text-critical" onClick={() => void remove(open)}>
                Delete
              </Button>
            </div>
            <dl className="grid grid-cols-[90px_1fr] gap-x-3 gap-y-2 border-t border-line pt-4 text-[14px]">
              <dt className="text-ink-3">Type</dt>
              <dd>{KINDS[open.kind].label}</dd>
              <dt className="text-ink-3">Size</dt>
              <dd>{formatFileSize(open.size)}</dd>
              <dt className="text-ink-3">Added</dt>
              <dd>{formatDate(open.added)}</dd>
              <dt className="text-ink-3">Attached to</dt>
              <dd>
                <a href={open.from.href} className="underline underline-offset-2">
                  {open.from.label}
                </a>
              </dd>
            </dl>
          </div>
        )}
      </Sheet>
    </AppShell>
  );
}
