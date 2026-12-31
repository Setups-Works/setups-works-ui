import { blocks } from "@/content/blocks";
import { components } from "@/content/components";
import { agentSkill } from "@/lib/agent-guide";
import { siteUrl } from "@/lib/site";
import { readSource } from "@/lib/source";

/*
 * The registry: every component, block and helper as something `npx shadcn add` understands.
 * The files on disk are the source. What each one needs is read from its imports.
 */

type FileType = "registry:ui" | "registry:lib" | "registry:hook" | "registry:component" | "registry:file";
type Entry = { name: string; title: string; description: string; type: FileType | "registry:block"; files: { path: string; type: FileType; target?: string }[] };

const lib = (file: string, description: string, name = `lib-${file}`): Entry => ({ name, title: file, description, type: "registry:lib", files: [{ path: `lib/${file}.ts`, type: "registry:lib" }] });

const hook = (name: string, description: string): Entry => ({ name, title: name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase()), description, type: "registry:hook", files: [{ path: `hooks/${name}.ts`, type: "registry:hook" }] });

const entries: Entry[] = [
  {
    name: "theme",
    title: "Theme",
    description: "The paper and ink tokens, and their Tailwind names.",
    type: "registry:file",
    files: ["tokens", "theme"].map((f) => ({ path: `styles/${f}.css`, type: "registry:file", target: `styles/${f}.css` })),
  },
  {
    name: "agent-skill",
    title: "Agent skill",
    description: "The design rules, for coding agents.",
    type: "registry:file",
    files: [".claude", ".agents"].map((d) => ({ path: "content/agent-guide.md", type: "registry:file", target: `~/${d}/skills/setups-works-ui/SKILL.md` })),
  },
  lib("utils", "cn(), which joins class names.", "utils"),
  lib("format", "Money, dates and counts, in one format everywhere."),
  lib("barcode", "EAN-13 and Code 128 encoding."),
  lib("scan", "Tells a barcode scan from typing."),
  lib("grid-nav", "Keyboard movement for the document grid."),
  lib("audio", "Clock text and waveform peaks."),
  lib("task-text", "Reads dates, times and priorities out of a sentence."),
  lib("radio-keys", "Arrow keys for a row of radio buttons."),
  hook("use-media-query", "A live media query."),
  hook("use-copy", "Copies text and says whether it worked."),
  hook("use-dismissed", "Remembers that someone closed something."),
  hook("use-autosave", "Saves shortly after a value stops changing, with retries."),
  hook("use-recorder", "Records the microphone."),
  hook("use-read-aloud", "Reads text with the voice built into the device."),
  ...components.map((c): Entry => ({ name: c.slug, title: c.title, description: c.description, type: "registry:ui", files: [{ path: `components/ui/${c.slug}.tsx`, type: "registry:ui" }] })),
  ...blocks.map((b): Entry => ({
    name: b.slug,
    title: b.title,
    description: b.description,
    type: "registry:block",
    files: [
      { path: `components/blocks/${b.slug}.tsx`, type: "registry:component", target: `components/blocks/${b.slug}.tsx` },
      ...(b.nav ? [{ path: `components/blocks/${b.nav}.ts`, type: "registry:component" as const, target: `components/blocks/${b.nav}.ts` }] : []),
    ],
  })),
];

export const registryNames = entries.map((e) => e.name);
export const itemUrl = (name: string) => `${siteUrl}/r/${name}.json`;

/** Turns an import path into the registry item that provides it. */
function itemFor(path: string): string | null {
  const [, folder, file] = /^@\/(components\/ui|lib|hooks)\/([\w-]+)$/.exec(path) ?? [];
  if (!folder || !file) return null;
  if (folder === "lib" && file !== "utils") return `lib-${file}`;
  return file;
}

export async function dependenciesOf(name: string): Promise<{ npm: string[]; items: string[] }> {
  const entry = entries.find((e) => e.name === name);
  const npm = new Set<string>();
  const items = new Set<string>();
  for (const f of entry?.files ?? []) {
    for (const [, from] of (await readSource(f.path)).matchAll(/from "([^"]+)"/g)) {
      const item = itemFor(from!);
      if (item) items.add(item);
      else if (!from!.startsWith("@/") && !/^react(-dom)?(\/|$)/.test(from!)) npm.add(from!);
    }
  }
  return { npm: [...npm].sort(), items: [...items].sort() };
}

/** One registry item in shadcn's format, with its files inside. Null when there is no such item. */
export async function registryItem(name: string) {
  const entry = entries.find((e) => e.name === name);
  if (!entry) return null;
  const { npm, items } = await dependenciesOf(name);
  const styled = entry.type === "registry:ui" || entry.type === "registry:block";
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: entry.name,
    type: entry.type,
    title: entry.title,
    description: entry.description,
    dependencies: npm,
    registryDependencies: [...(styled ? ["theme"] : []), ...items].map(itemUrl),
    files: await Promise.all(entry.files.map(async (f) => ({ ...f, content: name === "agent-skill" ? await agentSkill() : await readSource(f.path) }))),
    ...(name === "theme" && { docs: "Import both files after Tailwind in your global CSS: @import \"tailwindcss\"; @import \"../styles/tokens.css\"; @import \"../styles/theme.css\"; and remove the colours shadcn init added." }),
  };
}

export const registryIndex = () => ({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "setupsworks",
  homepage: siteUrl,
  items: entries.map(({ name, type, title, description }) => ({ name, type, title, description })),
});
