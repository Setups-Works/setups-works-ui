import type { Metadata } from "next";
import { A, C, Doc, H2, List, P, RefTable } from "@/components/site/doc";

export const metadata: Metadata = { title: "Layout", description: "The app frame, page widths, spacing and motion.", alternates: { canonical: "/docs/layout" } };

export default function Page() {
  return (
    <Doc href="/docs/layout" title="Layout" lead="One frame for every product: a rail, a top bar and a centred page.">
      <H2>The frame</H2>
      <P>
        <A href="/docs/components/app-shell">App Shell</A> gives you this. The numbers are here for when you need to match it.
      </P>
      <RefTable
        mono={false}
        head={["", "Workspace", "Operations"]}
        rows={[
          ["Rail and top bar", "48 px", "48 px"],
          ["Page width", "1120 px", "1280 px, or full for counters"],
          ["Design first for", "375 px phone", "1280×720 and 1366×768"],
          ["Below 768 px", "The rail hides; the menu opens as a drawer", "The same"],
        ]}
      />
      <H2>The page</H2>
      <List
        items={[
          <>
            Title on the left, one main action on the right. That is <A href="/docs/components/page-header">Page Header</A>.
          </>,
          "Search, filters and export sit in one row underneath.",
          "No sideways scrolling at 375 px. A wide table scrolls inside its own frame.",
        ]}
      />
      <H2>Dashboards</H2>
      <P>
        In a workspace, use two columns, <C>1.7fr</C> and <C>1fr</C>, and give every card its own empty line. In a business product, lead with figures. Each one links to the screen that explains it, and one that was never measured says “Not
        available yet” with the reason, not zero.
      </P>
      <H2>Spacing</H2>
      <RefTable mono={false} head={["What", "Size"]} rows={[["Inside a card", "16 to 22 px"], ["Between things", "8, 12 or 18 px"], ["Smallest target", "36 px with a mouse, 40 px by touch"]]} />
      <H2>Motion</H2>
      <P>Quick and quiet. Controls take 140 ms, panels 200 to 240 ms. Nothing bounces and nothing lifts on hover. For people who ask their device for less motion, it stops.</P>
    </Doc>
  );
}
