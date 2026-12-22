import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { Frame } from "@/components/site/frame";
import { PlaygroundLink } from "@/components/site/playground-link";
import { InstallCommand } from "@/components/site/install";
import { Badge, type Tint } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { blocks } from "@/content/blocks";
import { blockPrompt } from "@/lib/prompts";
import { itemUrl } from "@/lib/registry";
import { readSource } from "@/lib/source";

export const metadata: Metadata = { title: "Blocks", description: "Whole screens you can add and change.", alternates: { canonical: "/blocks" } };

export default function Page() {
  return (
    <main className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6">
      <h1 className="font-display text-[clamp(30px,4vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]">Blocks</h1>
      <p className="mt-3 max-w-[56ch] text-[16px] text-ink-2">Whole screens, wired up and working. Add one, swap in your own data and carry on. The names and numbers in them are made up.</p>
      <nav aria-label="Blocks" className="mt-6 flex flex-wrap gap-2">
        {blocks.map((b) => (
          <a key={b.slug} href={`#${b.slug}`} className="inline-flex h-8 items-center rounded-pill px-3 text-[13px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover hover:text-ink pointer-coarse:h-10">
            {b.title}
          </a>
        ))}
      </nav>
      {blocks.map(async (b) => (
        <section key={b.slug} id={b.slug} className="mt-16">
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="text-[21px] font-semibold tracking-[-0.018em]">{b.title}</h2>
            <Badge tint={{ Workspace: "green", Operations: "blue", Account: "violet" }[b.profile] as Tint}>{b.profile}</Badge>
            <p className="w-full text-[14px] text-ink-3">{b.description}</p>
          </div>
          <Tabs defaultValue="preview">
            <div className="flex items-end justify-between border-b border-line">
              <TabsList className="-mb-px border-b-0">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
                <TabsTrigger value="install">Install</TabsTrigger>
              </TabsList>
              <PlaygroundLink name={b.slug} />
            </div>
            <TabsContent value="preview">
              <Frame name={b.slug} title={b.title} height={b.height} />
            </TabsContent>
            <TabsContent value="code">
              <CodeBlock title={`components/blocks/${b.slug}.tsx`} code={await readSource(`components/blocks/${b.slug}.tsx`)} />
            </TabsContent>
            <TabsContent value="install">
              <InstallCommand urls={[itemUrl(b.slug)]} prompt={blockPrompt(b)} />
            </TabsContent>
          </Tabs>
        </section>
      ))}
    </main>
  );
}
