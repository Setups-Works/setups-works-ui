"use client";

import { useEffect, useRef, useState } from "react";

/** Records the microphone. `toggle` starts and stops it; `onDone` gets the clip. Pair it with RecordButton. */
export function useRecorder(onDone: (clip: Blob, seconds: number) => void, onError: (message: string) => void) {
  const [recording, setRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const recorder = useRef<MediaRecorder | null>(null);
  const starting = useRef(false);
  const gone = useRef(false);
  const callbacks = useRef({ onDone, onError });
  useEffect(() => {
    callbacks.current = { onDone, onError };
  });

  // leaving the page turns the microphone off
  useEffect(() => {
    gone.current = false;
    return () => {
      gone.current = true;
      if (recorder.current?.state === "recording") recorder.current.stop();
    };
  }, []);

  const toggle = async () => {
    if (recorder.current?.state === "recording") return recorder.current.stop();
    if (starting.current) return; // still waiting for permission
    starting.current = true;
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch {
      return callbacks.current.onError("The microphone is blocked. Allow it in your browser to record.");
    } finally {
      starting.current = false;
    }
    const release = () => stream.getTracks().forEach((t) => t.stop());
    if (gone.current) return release();
    const r = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    let n = 0;
    r.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    const timer = setInterval(() => setSeconds(++n), 1000);
    r.onstop = () => {
      clearInterval(timer);
      release();
      if (gone.current) return;
      setRecording(false);
      const clip = new Blob(chunks, { type: r.mimeType || "audio/webm" });
      if (clip.size) callbacks.current.onDone(clip, n);
    };
    recorder.current = r;
    setSeconds(0);
    setRecording(true);
    r.start();
  };
  return { recording, seconds, toggle };
}
