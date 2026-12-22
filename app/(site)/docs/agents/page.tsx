import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { A, C, Doc, H2, P, RefTable } from "@/components/site/doc";
import { InstallCommand } from "@/components/site/install";
import { skillPrompt } from "@/lib/prompts";
import { itemUrl } from "@/lib/registry";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "AI agents",
  description: "Let a coding agent build with Setups Works UI.",
  alternates: { canonical: "/docs/agents", types: { "text/markdown": "/docs/agents.md" } },
};

export default function Page() {
  return (
    <Doc href="/docs/agents" title="AI agents" lead="Give Claude Code, Cursor or Codex the design rules and the components, so what it builds looks like ours." markdown="/docs/agents.md">
      <H2>Add the skill</H2>
      <P>
        One file that tells an agent when and how to use Setups Works UI: which tokens to use, how to add a component, how to word a button and what to check at the end. It goes in <C>.claude/skills</C> and <C>.agents/skills</C>, where agents look by
        themselves.
      </P>
      <InstallCommand urls={[itemUrl("agent-skill")]} prompt={skillPrompt} />
      <H2>Connect the registry</H2>
      <P>
        shadcn has an MCP server that lets an agent search a registry and add from it. First name this registry in <C>components.json</C>:
      </P>
      <CodeBlock lang="json" title="components.json" code={`{\n  "registries": {\n    "@setupsworks": "${siteUrl}/r/{name}.json"\n  }\n}`} />
      <P>
        Then set up the server. Change <C>claude</C> to <C>cursor</C>, <C>vscode</C>, <C>codex</C> or <C>opencode</C> if you use one of those.
      </P>
      <InstallCommand command="mcp init --client claude" />
      <P>Now you can ask for things by name:</P>
      <CodeBlock lang="bash" code={`Add the quick-add component from @setupsworks to the tasks page.\nBuild a supplier list. Start from the medicine-list block in @setupsworks.`} />
      <H2>Pages as text</H2>
      <P>Agents that only read the web can use these. Every component page also has a Copy page button.</P>
      <RefTable
        head={["Address", "What is there"]}
        rows={[
          [<a key="a" href="/llms.txt">/llms.txt</a>, "Every page, one line each"],
          [<a key="a" href="/llms-full.txt">/llms-full.txt</a>, "The guide, and how to use every component"],
          [<a key="a" href="/docs/agents.md">/docs/agents.md</a>, "The guide alone, the same text as the skill"],
          ["/docs/components/button.md", "One component: rules, props, example and source"],
          ["/blocks/pos-counter.md", "One block, with its source"],
          [<a key="a" href="/r/registry.json">/r/registry.json</a>, "The registry, as JSON"],
        ]}
      />
      <H2>Check what it made</H2>
      <P>
        An agent can still slip. Look at the page in light and dark, at phone width, and with the keyboard alone. The <A href="/docs/keyboard">keyboard</A> and <A href="/docs/writing">writing</A> guides say what to look for.
      </P>
    </Doc>
  );
}
