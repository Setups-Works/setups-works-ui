import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { A, C, Doc, H2, List, P, RefTable } from "@/components/site/doc";

export const metadata: Metadata = { title: "Theming", description: "Schemes, accents, tints and tokens.", alternates: { canonical: "/docs/theming" } };

export default function Page() {
  return (
    <Doc href="/docs/theming" title="Theming" lead="Every colour is a token in one file. Components only ever use the names.">
      <H2>Schemes</H2>
      <P>
        Light is the default. Add a class to <C>&lt;html&gt;</C> to switch. Try them from the palette button at the top of this page.
      </P>
      <RefTable head={["Class", "Scheme"]} rows={[["(none)", "Light"], ["dark", "Dark"], ["cream", "Cream, a warmer light. For Workspace products."]]} />
      <H2>Accent</H2>
      <P>
        The person, or the business, picks one. It marks links, progress, selection and what is active. The main button stays ink.
      </P>
      <CodeBlock code={`<html data-accent="ocean">`} />
      <P>
        The choices are <C>ocean</C>, <C>grove</C>, <C>iris</C>, <C>rose</C>, <C>teal</C> and <C>slate</C>. Without the attribute, the accent is ink. To ship your own default, set it in <C>tokens.css</C>:
      </P>
      <CodeBlock lang="css" title="styles/tokens.css" code={`:root {\n  --accent-color: #0b6e5f;\n}\n:root.dark {\n  --accent-color: #3fb39d;\n}`} /> {/* design-ok: sample code */}
      <H2>Tints</H2>
      <P>
        For tags and categories. <C>at-amber</C> chooses the colour and <C>tint</C> paints it, so you need both. <A href="/docs/components/badge">Badge</A> does this for you.
      </P>
      <CodeBlock code={`<span className="at-amber tint rounded-xs px-1.5 text-[11.5px] font-medium">Exp 03/27</span>`} />
      <H2>Radius</H2>
      <RefTable
        head={["Class", "Size", "For"]}
        rows={[
          ["rounded-xs", "4 px", "Badges, keys"],
          ["rounded-tab", "6 px", "Tabs, icon buttons, menu items"],
          ["rounded-ctl", "8 px", "Buttons, inputs"],
          ["rounded-tile", "10 px", "Tables, callouts, choices"],
          ["rounded-card", "12 px", "Cards, dialogs, menus"],
          ["rounded-pill", "Full", "Avatars, switches"],
        ]}
      />
      <H2>Coming from shadcn</H2>
      <P>
        Names such as <C>bg-background</C>, <C>text-muted-foreground</C> and <C>border-border</C> work, and point at our tokens. One is different: <C>accent</C> means the accent colour here, not the hover fill. In a component copied from shadcn,
        change <C>bg-accent</C> to <C>bg-hover</C>.
      </P>
      <H2>Adding a token</H2>
      <List
        items={[
          <>
            Give it a value for every scheme in <C>tokens.css</C>.
          </>,
          <>
            Name it in <C>theme.css</C>, so Tailwind knows it.
          </>,
          "Check it in light, dark and cream, and with an accent on.",
        ]}
      />
      <P>
        See every colour on the <A href="/colors">Colors</A> page.
      </P>
    </Doc>
  );
}
