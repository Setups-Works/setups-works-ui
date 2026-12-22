import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Teach the merger our own radius, shadow and easing names, so a later class replaces an earlier one.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["xs", "tab", "ctl", "tile", "card", "dlg", "pill"],
      shadow: ["pop", "hair"],
      ease: ["sw", "sw-out"],
    },
  },
});

/** Joins class names; when two Tailwind classes conflict, the last one wins. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
