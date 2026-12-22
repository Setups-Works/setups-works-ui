"use client";

import { Paperclip } from "lucide-react";
import { useState } from "react";
import { ActivityLine } from "@/components/ui/activity-line";
import { Button } from "@/components/ui/button";
import { ChatComposer, ChatMessage } from "@/components/ui/chat";

export default function ChatDemo() {
  const [sent, setSent] = useState(["What is left for today?"]);
  const [text, setText] = useState("");
  return (
    <div className="flex w-full max-w-[460px] flex-col gap-4">
      <ChatMessage role="user">{sent[0]}</ChatMessage>
      <ChatMessage role="assistant">
        <ActivityLine state="done">Looked at your tasks</ActivityLine>
        <p>Two things: send the November invoice, which was due on 20 Dec, and book train tickets.</p>
      </ChatMessage>
      {sent.slice(1).map((m, i) => (
        <ChatMessage key={i} role="user">
          {m}
        </ChatMessage>
      ))}
      <ChatComposer
        value={text}
        onChange={setText}
        onSubmit={() => {
          setSent((all) => [...all, text.trim()]);
          setText("");
        }}
        tools={
          <Button variant="ghost" size="icon" aria-label="Attach a file">
            <Paperclip aria-hidden className="size-4" />
          </Button>
        }
      />
    </div>
  );
}
