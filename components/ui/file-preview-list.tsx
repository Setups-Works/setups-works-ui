"use client";

import { File as FileIcon, FileText, FileVideo, X } from "lucide-react";
import { useEffect, useState } from "react";
import { AudioPlayer } from "@/components/ui/audio-player";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { formatFileSize } from "@/lib/format";

const kindOf = (f: File) => (f.type === "application/pdf" ? "pdf" : (/^(image|audio|video)\//.exec(f.type)?.[1] ?? "file"));

/** An address for the file while it is on screen, released afterwards. */
function useObjectUrl(file: File): string | null {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [file]);
  return url;
}

/** Files picked but not sent yet: a thumbnail you can enlarge, a player for audio, an icon for the rest. */
export function FilePreviewList({ files, onRemove, label = "Attachments" }: { files: readonly File[]; onRemove: (index: number) => void; label?: string }) {
  if (files.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-col gap-2">
      {files.map((f, i) => (
        <FileRow key={`${f.name}-${f.size}-${f.lastModified}`} file={f} onRemove={() => onRemove(i)} />
      ))}
    </ul>
  );
}

function FileRow({ file, onRemove }: { file: File; onRemove: () => void }) {
  const url = useObjectUrl(file);
  const kind = kindOf(file);
  const Glyph = kind === "pdf" ? FileText : kind === "video" ? FileVideo : FileIcon;
  return (
    <li className="flex items-center gap-3 rounded-tile bg-raised p-2 pr-2.5 shadow-[inset_0_0_0_1px_var(--line)]">
      {kind === "image" && url ? (
        <Dialog>
          <DialogTrigger aria-label={`Preview ${file.name}`} className="size-11 shrink-0 overflow-hidden rounded-ctl bg-sunken">
            <img src={url} alt="" className="size-full object-cover" />
          </DialogTrigger>
          <DialogContent title={file.name} description={formatFileSize(file.size)} className="sm:max-w-[720px]">
            <img src={url} alt={file.name} className="mx-auto max-h-[65dvh] max-w-full rounded-ctl object-contain" />
          </DialogContent>
        </Dialog>
      ) : (
        kind !== "audio" && (
          <span className="grid size-11 shrink-0 place-items-center rounded-ctl bg-sunken text-ink-3">
            <Glyph aria-hidden className="size-5" />
          </span>
        )
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13.5px] font-medium">{file.name}</p>
        <p className="text-[12px] text-ink-3">{formatFileSize(file.size)}</p>
        {kind === "audio" && url && <AudioPlayer src={url} label={file.name} className="mt-1.5" />}
      </div>
      <button type="button" aria-label={`Remove ${file.name}`} onClick={onRemove} className="grid size-8 shrink-0 place-items-center rounded-tab text-ink-3 hover:bg-hover hover:text-ink">
        <X aria-hidden className="size-4" />
      </button>
    </li>
  );
}
