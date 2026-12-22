"use client";

import { useEffect, useState } from "react";

/**
 * Remembers, on this device, that someone closed something. It starts hidden, so a closed notice never flashes on load.
 * Change the key to show it again: add the announcement’s id, or the date for a daily tip.
 */
export function useDismissed(key: string): [dismissed: boolean, dismiss: () => void] {
  const [dismissed, setDismissed] = useState(true);
  useEffect(() => {
    try {
      setDismissed(localStorage.getItem(key) === "1");
    } catch {
      setDismissed(false); // storage is blocked: show it every time
    }
  }, [key]);
  return [
    dismissed,
    () => {
      setDismissed(true);
      try {
        localStorage.setItem(key, "1");
      } catch {
        // storage is blocked: it comes back on the next visit
      }
    },
  ];
}
