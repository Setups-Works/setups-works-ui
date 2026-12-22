import type { Metadata } from "next";
import Link from "next/link";
import { Doc, H2 } from "@/components/site/doc";
import { components, groups } from "@/content/components";

export const metadata: Metadata = { title: "Components", description: `All ${components.length} components in Setups Works UI.`, alternates: { canonical: "/docs/components" } };

export default function Page() {
  return (
    <Doc href="/docs/components" title="Components" lead={`${components.length} pieces, each with a live example, its source and the rules for using it.`}>
      {groups.map((g) => (
        <section key={g.title}>
          <H2>{g.title}</H2>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {g.items.map((c) => (
              <li key={c.slug} className="border-b border-line py-1.5">
                <Link href={`/docs/components/${c.slug}`} className="-mx-3 block h-full rounded-ctl px-3 py-2.5 hover:bg-hover">
                  <span className="block text-[14.5px] font-medium">{c.title}</span>
                  <span className="block text-[13px] text-ink-3">{c.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Doc>
  );
}
