import type { Metadata } from "next";
import { C, Doc, H2, List, P, RefTable } from "@/components/site/doc";

export const metadata: Metadata = { title: "Typography", description: "Typefaces, sizes and rules.", alternates: { canonical: "/docs/typography" } };

const samples: [string, string, React.ReactNode][] = [
  ["Home title", "30 to 44 px, 600", <span key="a" className="text-[clamp(30px,4vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]">Tuesday, 22 December</span>],
  ["Page title", "26 to 32 px, 600", <span key="b" className="text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em]">Medicines</span>],
  ["Figure", "24 px, 500", <span key="c" className="text-[24px] font-medium tabular-nums">₹48,260.50</span>],
  ["Card title", "15 px, 600", <span key="d" className="text-[15px] font-semibold">Jump back in</span>],
  ["Body", "14 to 16 px, 400", <span key="e" className="text-[14px]">Every item you stock, with its tax rate and pack size.</span>],
  ["Label", "12.5 px, 500", <span key="f" className="text-[12.5px] font-medium text-ink-2">Invoice date</span>],
  ["Code and amounts", "13.5 px, mono", <span key="g" className="font-mono text-[13.5px]">S-1042 1,240.50</span>],
];

export default function Page() {
  return (
    <Doc href="/docs/typography" title="Typography" lead="Geist does nearly everything. Size and weight set the order, not colour.">
      <H2>Scale</H2>
      <dl className="divide-y divide-line rounded-tile shadow-[inset_0_0_0_1px_var(--line)]">
        {samples.map(([name, spec, sample]) => (
          <div key={name} className="grid gap-2 p-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:items-center">
            <dt>
              <span className="block text-[13.5px] font-medium">{name}</span>
              <span className="text-[12.5px] text-ink-3">{spec}</span>
            </dt>
            <dd className="min-w-0">{sample}</dd>
          </div>
        ))}
      </dl>
      <H2>Typefaces</H2>
      <RefTable
        head={["Class", "Face", "For"]}
        rows={[
          ["font-sans", "Geist", "The interface"],
          ["font-mono", "Geist Mono", "Amounts, quantities, IDs, shortcuts"],
          ["font-brand", "Instrument Serif", "The product’s name, and nothing else"],
        ]}
      />
      <P>For Tamil and Hindi, add Noto Sans Tamil and Noto Sans Devanagari as fallbacks. The browser picks them when it needs to.</P>
      <H2>Rules</H2>
      <List
        items={[
          "Nothing smaller than 11 px.",
          <>
            Right-align numbers in tables, with <C>tabular-nums</C> so digits line up.
          </>,
          <>
            Use <C>text-ink-3</C> or darker for anything a person must read. <C>text-ink-4</C> is for placeholders and decoration.
          </>,
        ]}
      />
    </Doc>
  );
}
