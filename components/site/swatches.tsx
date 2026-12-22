"use client";

import { toast } from "@/components/ui/toast";

/** Colour tiles. Pressing one copies its Tailwind name. */
export function Swatches({ items }: { items: { name: string; token: string; use: string }[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((s) => (
        <li key={s.name}>
          <button
            type="button"
            onClick={() =>
              navigator.clipboard.writeText(s.name).then(
                () => toast.success(`Copied ${s.name}`),
                () => toast.error(`Couldn’t copy. The name is ${s.name}.`),
              )
            }
            className="w-full rounded-card p-2 text-left shadow-[inset_0_0_0_1px_var(--line)] hover:bg-hover"
          >
            <span aria-hidden className="block h-16 rounded-ctl shadow-[inset_0_0_0_1px_var(--line)]" style={{ background: `var(${s.token})` }} />
            <span className="block px-1.5 pt-2.5 font-mono text-[12.5px] font-medium">{s.name}</span>
            <span className="block px-1.5 pb-1 text-[12.5px] text-ink-3">{s.use}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
