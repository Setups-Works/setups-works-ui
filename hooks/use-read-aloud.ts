"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

const never = () => () => {};

/** Reads text with the voice built into the browser or computer. Nothing is sent anywhere, and `toggle` again stops it. */
export function useReadAloud(text: string) {
  const [speaking, setSpeaking] = useState(false);
  const can = useSyncExternalStore(
    never,
    () => "speechSynthesis" in window,
    () => false,
  );
  useEffect(() => {
    if (!speaking) return;
    return () => window.speechSynthesis.cancel();
  }, [speaking]);

  const toggle = () => {
    if (speaking) return setSpeaking(false);
    const synth = window.speechSynthesis;
    synth.cancel(); // another text may still be read
    // Browsers stop in the middle of a very long utterance, so each sentence or so is one of its own.
    const parts = text
      .split(/\n+/)
      .flatMap((line) => line.match(/.{1,220}(?:[.!?…]\s|$)|.{1,220}(?:\s|$)/g) ?? [])
      .filter((p) => p.trim());
    if (!parts.length) return;
    parts.forEach((p, i) => {
      const said = new SpeechSynthesisUtterance(p.trim());
      said.onerror = () => setSpeaking(false);
      if (i === parts.length - 1) said.onend = () => setSpeaking(false);
      synth.speak(said);
    });
    setSpeaking(true);
  };
  return { can, speaking, toggle };
}
