import type { Metadata } from "next";
import { readdir } from "node:fs/promises";
import { join } from "node:path";
import { Runner } from "@/components/playground/runner";
import { readSource } from "@/lib/source";

export const dynamic = "force-static";
export const metadata: Metadata = { title: "Preview", robots: { index: false } };

/** Every word in our own files that could be a class. Tailwind ignores the rest. */
async function candidates() {
  const files = (
    await Promise.all(
      ["components/ui", "components/blocks", "examples"].map(async (folder) => (await readdir(join(/*turbopackIgnore: true*/ process.cwd(), folder))).map((f) => `${folder}/${f}`)),
    )
  ).flat();
  const text = (await Promise.all(files.map(readSource))).join(" ");
  return [...new Set(text.split(/[\s"'`{}<>]+/))].filter((w) => /^[a-z!*[-]/.test(w) && w.length < 160 && !/[;$]|=>|^\W+$/.test(w));
}

export default async function Page() {
  const [theme, tokens, tailwindTheme, utilities, known] = await Promise.all([
    readSource("styles/theme.css"),
    readSource("styles/tokens.css"),
    readSource("node_modules/tailwindcss/theme.css"),
    readSource("node_modules/tailwindcss/utilities.css"),
    candidates(),
  ]);
  return (
    <Runner
      css={'@layer theme, base, components, utilities;\n@import "tw-theme" layer(theme);\n@import "tw-utilities" layer(utilities);\n@import "our-tokens";\n@import "our-theme";'}
      sheets={{ "tw-theme": tailwindTheme, "tw-utilities": utilities, "our-tokens": tokens, "our-theme": theme }}
      known={known}
    />
  );
}
