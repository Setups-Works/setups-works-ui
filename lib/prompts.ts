import type { BlockDoc } from "@/content/blocks";
import type { ComponentDoc } from "@/content/components";
import { site, siteUrl } from "@/lib/site";

/*
 * What the “Copy prompt” buttons copy: a request to paste into Claude Code, Cursor or Codex.
 * {{command}} becomes the install command for the reader's package manager.
 */
const guide = `Follow the design rules in ${siteUrl}/docs/agents.md.`;
const keep = "If the command would replace a file I already have, show me the difference and ask first.";

export const componentPrompt = (c: ComponentDoc) => `Add the ${c.title} component from ${site.name} to this project.

1. Read ${siteUrl}/docs/components/${c.slug}.md for its props, rules and a working example.
2. Run: {{command}}
   ${keep}
3. ${guide}

Then ask me where to use it, unless I have already said.`;

export const blockPrompt = (b: BlockDoc) => `Add the “${b.title}” screen from ${site.name} to this project.

1. Read ${siteUrl}/blocks/${b.slug}.md to see what it does and what it is built from.
2. Run: {{command}}
   ${keep}
3. Put it on a route that fits this project. Its names and numbers are made up: replace them with our real data, and tell me about anything you could not connect.
4. ${guide}`;

export const skillPrompt = `Teach this project to use ${site.name}.

1. Run: {{command}}
2. Read the skill it adds, at .claude/skills/setups-works-ui/SKILL.md (the same file is in .agents/skills).
3. Follow it whenever you build or change UI here.`;

export const setupPrompt = `Set up ${site.name} in this project. It needs React 19 and Tailwind CSS v4: check both first, and stop and tell me if either is missing.

1. Read ${siteUrl}/docs/agents.md for the design rules.
2. If there is no components.json, run: npx shadcn@latest init
3. In components.json, add this to "registries": "@setupsworks": "${siteUrl}/r/{name}.json"
4. Run: npx shadcn@latest add @setupsworks/theme @setupsworks/button @setupsworks/agent-skill
   ${keep}
5. In the global stylesheet, import tokens.css and then theme.css straight after Tailwind. Remove the colour variables and the @theme block that shadcn init added, because they use the same names. Keep any styles that are ours.
6. Load the fonts Geist, Geist Mono and Instrument Serif as the CSS variables --font-geist, --font-geist-mono and --font-brand-serif on the html element.
7. Show one Button on a page, run the type check and the build, and tell me what you changed.

Use this project's own package manager in place of npx if it has one.`;
