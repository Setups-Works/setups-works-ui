import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { A, C, Doc, H2, P } from "@/components/site/doc";
import { CopyPrompt } from "@/components/site/copy-prompt";
import { InstallCommand } from "@/components/site/install";
import { components } from "@/content/components";
import { componentPrompt, setupPrompt } from "@/lib/prompts";
import { itemUrl } from "@/lib/registry";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = { title: "Installation", description: "Add Setups Works UI to a React project.", alternates: { canonical: "/docs/installation" } };

export default function Page() {
  return (
    <Doc href="/docs/installation" title="Installation" lead="Five short steps. You need React 19 and Tailwind CSS v4.">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-tile bg-side p-4 shadow-[inset_0_0_0_1px_var(--line)]">
        <p className="max-w-[48ch] text-[14px] text-ink-2">
          <span className="font-medium text-ink">Using a coding agent?</span> Paste this prompt into Claude Code, Cursor or Codex and it does all five steps.
        </p>
        <CopyPrompt variant="default" prompt={setupPrompt} label="Copy setup prompt" />
      </div>
      <H2>1. Set up shadcn</H2>
      <P>
        In a new or existing Next.js or Vite project, run the shadcn setup. It creates <C>components.json</C>, which says where files go.
      </P>
      <InstallCommand command="init" />
      <H2>2. Add the theme</H2>
      <P>
        This adds <C>styles/tokens.css</C> and <C>styles/theme.css</C>. Every component brings them along too, if you skip this step.
      </P>
      <InstallCommand urls={[itemUrl("theme")]} />
      <P>
        Then make your global stylesheet start like this. Remove the colour variables and the <C>@theme</C> block that shadcn added, because they use the same names.
      </P>
      <CodeBlock lang="css" title="app/globals.css" code={`@import "tailwindcss";\n@import "../styles/tokens.css";\n@import "../styles/theme.css";`} />
      <H2>3. Load the fonts</H2>
      <P>Geist for the interface, Geist Mono for figures, Instrument Serif for your product’s name and nothing else.</P>
      <CodeBlock
        title="app/layout.tsx"
        code={`import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const brand = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-brand-serif" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${sans.variable} \${mono.variable} \${brand.variable}\`}>
      <body>{children}</body>
    </html>
  );
}`}
      />
      <H2>4. Add a component</H2>
      <P>Anything it depends on comes with it, npm packages included.</P>
      <InstallCommand urls={[itemUrl("button")]} prompt={componentPrompt(components.find((c) => c.slug === "button")!)} />
      <CodeBlock className="mt-4" code={`import { Button } from "@/components/ui/button";\n\nexport function SaveBill() {\n  return <Button>Save bill</Button>;\n}`} />
      <H2>5. Use a short name</H2>
      <P>
        Optional. Tell shadcn about this registry and you can write <C>@setupsworks/button</C> in place of the full address.
      </P>
      <CodeBlock lang="json" title="components.json" code={`{\n  "registries": {\n    "@setupsworks": "${siteUrl}/r/{name}.json"\n  }\n}`} />
      <P>
        <C>utils</C> and components such as <C>button</C> share file names with shadcn’s own, so ours replace them. Next, make it yours in <A href="/docs/theming">Theming</A>.
      </P>
    </Doc>
  );
}
