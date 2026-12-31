"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InlineEditor } from "@/components/ui/inline-editor";

export default function InlineEditorDemo() {
  const [note, setNote] = useState({ title: "Kitchen", text: "Ask about the tiles before Friday." });
  const [editing, setEditing] = useState(true);
  return (
    <div className="w-full max-w-[440px]">
      {editing ? (
        <InlineEditor
          label="Note"
          initialTitle={note.title}
          initial={note.text}
          onCancel={() => setEditing(false)}
          onSave={(text, title) => {
            setNote({ title, text });
            setEditing(false);
          }}
        />
      ) : (
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-medium">{note.title}</p>
            <p className="text-[14px] whitespace-pre-line text-ink-2">{note.text}</p>
          </div>
          <Button variant="outline" onClick={() => setEditing(true)}>
            Edit
          </Button>
        </div>
      )}
    </div>
  );
}
