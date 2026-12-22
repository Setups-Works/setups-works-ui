"use client";

import { useEffect, useRef, useState } from "react";

export type SaveState = "idle" | "saving" | "saved" | "error";

/**
 * Calls `save` shortly after `value` stops changing. The value it starts with is never saved. A failed save is tried three
 * more times before it says so. Give each document its own `key` on the component, so one never saves over another.
 */
export function useAutosave<T>(value: T, save: (value: T) => Promise<unknown>, delay = 800): SaveState {
  const [state, setState] = useState<SaveState>("idle");
  const first = useRef(value);
  const changed = useRef(false);
  const latest = useRef(save);
  useEffect(() => {
    latest.current = save;
  });
  useEffect(() => {
    if (!changed.current && Object.is(first.current, value)) return;
    changed.current = true; // from here on every value is saved, also one that goes back to the start
    let live = true;
    let timer: ReturnType<typeof setTimeout>;
    setState("saving");
    const attempt = async (left: number) => {
      try {
        await latest.current(value);
        if (live) setState("saved");
      } catch {
        if (!live) return;
        if (left > 0) timer = setTimeout(() => void attempt(left - 1), 2000);
        else setState("error");
      }
    };
    timer = setTimeout(() => void attempt(3), delay);
    return () => {
      live = false;
      clearTimeout(timer);
    };
  }, [value, delay]);
  return state;
}
