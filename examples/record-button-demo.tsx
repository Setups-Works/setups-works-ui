"use client";

import { useEffect, useState } from "react";
import { RecordButton } from "@/components/ui/record-button";

export default function RecordButtonDemo() {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    if (!recording) return;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [recording]);
  return (
    <RecordButton
      recording={recording}
      seconds={seconds}
      onToggle={() => {
        setSeconds(0);
        setRecording(!recording);
      }}
    />
  );
}
