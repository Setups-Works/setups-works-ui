import { blocks, type BlockDoc } from "@/content/blocks";
import { groups, components, type ComponentDoc } from "@/content/components";
import { guides } from "@/content/nav";
import { agentGuide } from "@/lib/agent-guide";
import { dependenciesOf, itemUrl } from "@/lib/registry";
import { samplePath } from "@/lib/samples";
import { site, siteUrl } from "@/lib/site";
import { readSource } from "@/lib/source";

/*
 * The docs as Markdown, for AI agents and for the “Copy page” button. It is made from the same content as the pages.
 */

const fence = (code: string, lang = "tsx") => `\`\`\`${lang}\n${code.trim()}\n\`\`\``;
const cell = (text: string) => text.replaceAll("|", "\\|");
const add = (name: string) => fence(`npx shadcn@latest add ${itemUrl(name)}`, "bash");

export async function componentMarkdown(c: ComponentDoc): Promise<string> {
  const [needs, source, ...examples] = await Promise.all([dependenciesOf(c.slug), readSource(`components/ui/${c.slug}.tsx`), ...c.examples.map(async (e) => ({ title: e.title, code: await readSource(samplePath(e.name)) }))]);
  return [
    `# ${c.title}`,
    c.description,
    `Page: ${siteUrl}/docs/components/${c.slug}`,
    `## Install\n\n${add(c.slug)}`,
    [needs.npm.length && `npm packages: ${needs.npm.join(", ")}`, needs.items.length && `Also added: ${needs.items.join(", ")}`].filter(Boolean).join("\n\n"),
    `## Usage\n\n${fence(c.usage)}`,
    c.rules && `## Rules\n\n${c.rules.map((r) => `- ${r}`).join("\n")}`,
    c.props && `## Props\n\n| Prop | Type | What it does |\n|---|---|---|\n${c.props.map(([name, type, what]) => `| ${cell(name)} | \`${cell(type)}\` | ${cell(what)} |`).join("\n")}`,
    ...examples.map((e, i) => `## ${i === 0 ? "Example" : `Example: ${e.title ?? "more"}`}\n\n${fence(e.code)}`),
    `## Source\n\n\`components/ui/${c.slug}.tsx\`\n\n${fence(source)}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}

export async function blockMarkdown(b: BlockDoc): Promise<string> {
  const [needs, source] = await Promise.all([dependenciesOf(b.slug), readSource(`components/blocks/${b.slug}.tsx`)]);
  return [
    `# ${b.title}`,
    b.description,
    `Kind: ${b.profile}. Live: ${siteUrl}/view/${b.slug}`,
    `## Install\n\n${add(b.slug)}`,
    `Built from: ${needs.items.join(", ")}`,
    "The names and numbers in it are made up. Replace them with real data, and the comments show where requests go.",
    `## Source\n\n\`components/blocks/${b.slug}.tsx\`\n\n${fence(source)}`,
  ].join("\n\n");
}

/** Every Markdown page, by the name it is served under. */
export const markdownPages: Record<string, () => Promise<string>> = {
  guide: agentGuide,
  ...Object.fromEntries(components.map((c) => [`component-${c.slug}`, () => componentMarkdown(c)])),
  ...Object.fromEntries(blocks.map((b) => [`block-${b.slug}`, () => blockMarkdown(b)])),
};

/** /llms.txt: what there is, one line each, with links to the Markdown. */
export function llmsIndex(): string {
  return [
    `# ${site.name}`,
    `> ${site.description}`,
    `React 19, Tailwind CSS v4 and Radix, installed with the shadcn CLI: \`npx shadcn@latest add ${itemUrl("<name>")}\`. Read the guide before writing any UI. Every page below is Markdown.`,
    `## Start here\n\n- [Guide for agents](${siteUrl}/docs/agents.md): the design rules, how to add components, and how to check the result\n- [Everything in one file](${siteUrl}/llms-full.txt): the guide, with the usage, props and rules of every component\n- [Registry index](${siteUrl}/r/registry.json): the items as JSON`,
    ...groups.map((g) => `## Components: ${g.title}\n\n${g.items.map((c) => `- [${c.title}](${siteUrl}/docs/components/${c.slug}.md): ${c.description}`).join("\n")}`),
    `## Blocks\n\nWhole screens, ready to change.\n\n${blocks.map((b) => `- [${b.title}](${siteUrl}/blocks/${b.slug}.md): ${b.description}`).join("\n")}`,
    `## Optional\n\nGuides for people, as web pages.\n\n${guides.map((g) => `- [${g.title}](${siteUrl}${g.href})`).join("\n")}`,
  ].join("\n\n");
}

/** /llms-full.txt: the guide and every component’s usage, props and rules. Source stays on each component’s own page. */
export async function llmsFull(): Promise<string> {
  const part = (c: ComponentDoc) =>
    [
      `### ${c.title} (\`${c.slug}\`)`,
      c.description,
      fence(c.usage),
      c.props?.map(([name, type, what]) => `- \`${name}\` (\`${type}\`): ${what}`).join("\n"),
      c.rules && `Rules:\n\n${c.rules.map((r) => `- ${r}`).join("\n")}`,
    ]
      .filter(Boolean)
      .join("\n\n");
  return [await agentGuide(), ...groups.map((g) => `## Components: ${g.title}\n\n${g.items.map(part).join("\n\n")}`), `## Blocks\n\n${blocks.map((b) => `- \`${b.slug}\`: ${b.title}. ${b.description}`).join("\n")}`].join("\n\n");
}
