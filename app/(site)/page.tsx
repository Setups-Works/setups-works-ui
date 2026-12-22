import type { Metadata } from "next";
import Link from "next/link";
import { Frame } from "@/components/site/frame";
import { InstallCommand } from "@/components/site/install";
import { Showcase } from "@/components/site/showcase";
import { Button } from "@/components/ui/button";
import { components } from "@/content/components";
import { skillPrompt } from "@/lib/prompts";
import { itemUrl } from "@/lib/registry";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <main className="mx-auto max-w-[1400px] px-4 sm:px-6">
      <section className="pt-14 pb-12 sm:pt-20">
        <h1 className="max-w-[17ch] font-display text-[clamp(34px,5.4vw,60px)] leading-[1.04] font-semibold tracking-[-0.035em]">Paper, ink and the parts we build with</h1>
        <p className="mt-5 max-w-[54ch] text-[17px] leading-relaxed text-ink-2">
          Setups Works UI is the design language behind every Setups Works product: {components.length} React components on Radix, with the source yours to change.
        </p>
        <div className="mt-7 flex flex-wrap gap-2">
          <Button size="lg" asChild>
            <Link href="/docs/installation">Get started</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/docs/components">See the components</Link>
          </Button>
          <Button size="lg" variant="ghost" asChild>
            <Link href="/playground">Try the playground</Link>
          </Button>
        </div>
      </section>

      <section aria-label="Components in use">
        <Showcase />
      </section>

      <section className="py-20">
        <h2 className="font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">Or start with a whole screen</h2>
        <p className="mt-3 mb-6 max-w-[56ch] text-[16px] text-ink-2">
          This counter works. Type “cet” and press Enter, change a quantity, then F10 to save.{" "}
          <Link href="/blocks" className="font-medium text-ink underline decoration-line-3 underline-offset-4 hover:decoration-ink">
            See all blocks
          </Link>
        </p>
        <Frame name="pos-counter" title="Counter" height={560} />
      </section>

      <section className="grid items-center gap-8 border-t border-line py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">Add one with a command</h2>
          <p className="mt-3 max-w-[48ch] text-[16px] text-ink-2">The shadcn command line tool copies the file into your project, along with everything it needs.</p>
        </div>
        <InstallCommand urls={[itemUrl("button")]} />
      </section>

      <section className="grid items-center gap-8 border-t border-line py-20 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">Give your coding agent the rules</h2>
          <p className="mt-3 max-w-[48ch] text-[16px] text-ink-2">
            One file teaches Claude Code, Cursor or Codex to build with these parts. Every component page is also plain Markdown.{" "}
            <Link href="/docs/agents" className="font-medium text-ink underline decoration-line-3 underline-offset-4 hover:decoration-ink">
              How it works
            </Link>
          </p>
        </div>
        <InstallCommand urls={[itemUrl("agent-skill")]} prompt={skillPrompt} />
      </section>
    </main>
  );
}
