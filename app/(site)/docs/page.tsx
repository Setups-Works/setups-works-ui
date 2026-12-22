import type { Metadata } from "next";
import { A, Doc, H2, List, P, RefTable } from "@/components/site/doc";
import { blocks } from "@/content/blocks";
import { components } from "@/content/components";

export const metadata: Metadata = { title: "Introduction", description: "What Setups Works UI is, and the ideas behind it.", alternates: { canonical: "/docs" } };

export default function Page() {
  return (
    <Doc href="/docs" title="Introduction" lead="One design language for every Setups Works product, and the React components that carry it.">
      <P>
        Setups Works UI has {components.length} components and {blocks.length} full screens. They come from two products we run: Naazhi, a personal workspace, and our medical ERP, which people use at a pharmacy counter all day. What
        worked in both is here.
      </P>
      <P>
        It is not a package you install. You add a component and its source lands in your project, where you can change it. That is the <A href="https://ui.shadcn.com">shadcn/ui</A> way of working, and we use the same command line tool and the same
        Radix primitives underneath.
      </P>
      <H2>Paper and ink</H2>
      <P>Everything shares one look: near-white paper, charcoal ink, one-pixel hairlines. Colour is kept for meaning.</P>
      <List
        items={[
          "Surfaces are flat. Only menus, popovers and dialogs cast a shadow.",
          "The main button is ink. There is one per view.",
          "One accent, chosen by the person, marks links, progress and selection.",
          "Status always has words. Colour only helps.",
          "No gradients, no glow, no glass.",
        ]}
      />
      <H2>Two profiles</H2>
      <P>Colour, type and controls never change between products. Density and layout do, so pick the profile that fits.</P>
      <RefTable
        mono={false}
        head={["Profile", "For", "Feels like"]}
        rows={[
          ["Workspace", "Personal and team tools", "Calm pages, cards, room to write and plan"],
          ["Operations", "Business software", "Dense tables, long forms, counters, a keyboard under both hands"],
        ]}
      />
      <H2>Where to go next</H2>
      <List
        items={[
          <>
            <A href="/docs/installation">Install</A> the theme and your first component.
          </>,
          <>
            Browse <A href="/docs/components">all components</A>.
          </>,
          <>
            Start from a <A href="/blocks">whole screen</A>.
          </>,
        ]}
      />
    </Doc>
  );
}
