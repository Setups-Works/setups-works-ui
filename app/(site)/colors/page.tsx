import type { Metadata } from "next";
import { Swatches } from "@/components/site/swatches";

export const metadata: Metadata = { title: "Colors", description: "Every token, in the scheme you are using now.", alternates: { canonical: "/colors" } };

const sets: { title: string; note: string; items: [name: string, token: string, use: string][] }[] = [
  { title: "Surfaces", note: "Four layers of paper.", items: [["bg-paper", "--paper", "The page"], ["bg-side", "--side", "Sidebar, table header"], ["bg-raised", "--raised", "Cards, menus, dialogs"], ["bg-sunken", "--sunken", "Wells, disabled fields"]] },
  { title: "Ink", note: "Use ink-3 or darker for anything a person must read.", items: [["text-ink", "--ink", "Main text, main button"], ["text-ink-2", "--ink-2", "Secondary text"], ["text-ink-3", "--ink-3", "Labels, details"], ["text-ink-4", "--ink-4", "Placeholders, decoration"]] },
  { title: "Lines and fills", note: "Hairlines do the work shadows usually do.", items: [["border-line", "--line", "Card edge, dividers"], ["border-line-2", "--line-2", "Inputs, outline buttons"], ["border-line-3", "--line-3", "Focused input"], ["bg-hover", "--hover", "Hover"], ["bg-press", "--press", "Pressed"]] },
  { title: "Feedback", note: "Always with words or an icon, never alone.", items: [["text-critical", "--critical", "Error, expired, delete"], ["text-success", "--success", "Paid, synced, done"], ["text-warning", "--warning", "Near a limit. Icons only"], ["text-coral", "--coral", "Unread, today"], ["text-data", "--data", "Focus ring, first chart series"]] },
  { title: "Accent", note: "Change it from the palette button above.", items: [["bg-accent", "--accent-color", "Links, progress, active"], ["bg-accent-wash", "--accent-wash", "Selected row"], ["border-accent-line", "--accent-line", "Selected edge"]] },
  { title: "Tints", note: "Tags, categories and charts. Pair with the tint class.", items: ["blue", "green", "amber", "red", "violet", "pink", "slate"].map((t) => [`at-${t}`, `--f-${t}`, t[0]!.toUpperCase() + t.slice(1)]) },
];

export default function Page() {
  return (
    <main className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-[clamp(30px,4vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]">Colors</h1>
      <p className="mt-3 max-w-[56ch] text-[16px] text-ink-2">Every token, shown in the scheme you are using now. Press one to copy its class.</p>
      {sets.map((s) => (
        <section key={s.title} className="mt-12">
          <h2 className="text-[17px] font-semibold">{s.title}</h2>
          <p className="mt-1 mb-4 text-[13.5px] text-ink-3">{s.note}</p>
          <Swatches items={s.items.map(([name, token, use]) => ({ name, token, use }))} />
        </section>
      ))}
    </main>
  );
}
