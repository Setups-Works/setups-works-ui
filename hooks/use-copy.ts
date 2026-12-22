"use client";

import { useEffect, useRef, useState } from "react";

/** Copies text and says so for two seconds. `failed` is true when the browser refused; `copy` also resolves to whether it worked. */
export function useCopy() {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return {
    copied: state === "copied",
    failed: state === "failed",
    copy: async (text: string): Promise<boolean> => {
      clearTimeout(timer.current);
      try {
        await navigator.clipboard.writeText(text);
        setState("copied");
        timer.current = setTimeout(() => setState("idle"), 2000);
        return true;
      } catch {
        setState("failed");
        return false;
      }
    },
  };
}
