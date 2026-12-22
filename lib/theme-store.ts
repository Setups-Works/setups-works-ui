"use client";

import { useSyncExternalStore } from "react";
import { applyTheme } from "@/lib/theme-script";

export const SCHEMES = ["light", "dark", "cream", "system"] as const;
export const ACCENTS = ["ink", "ocean", "grove", "iris", "rose", "teal", "slate"] as const;
export type Scheme = (typeof SCHEMES)[number];
export type Accent = (typeof ACCENTS)[number];


const listeners = new Set<() => void>();
const refresh = () => {
  applyTheme();
  listeners.forEach((l) => l());
};

function subscribe(listener: () => void) {
  if (listeners.size === 0) {
    // "storage" fires in other windows, which keeps the framed previews in step
    window.addEventListener("storage", refresh);
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", refresh);
  }
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export function setTheme(key: "scheme" | "accent", value: Scheme | Accent) {
  try {
    localStorage.setItem(key, value);
  } catch {
    document.documentElement.dataset[key] = value;
  }
  refresh();
}

export function useTheme(): { scheme: Scheme; accent: Accent } {
  const scheme = useSyncExternalStore(subscribe, () => document.documentElement.dataset.scheme ?? "system", () => "system") as Scheme;
  const accent = useSyncExternalStore(subscribe, () => document.documentElement.dataset.accent ?? "ink", () => "ink") as Accent;
  return { scheme, accent };
}
