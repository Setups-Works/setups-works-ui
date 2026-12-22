import { blocks } from "@/content/blocks";
import { components } from "@/content/components";

export type Sample = { name: string; title: string; /** A whole screen: shown edge to edge. */ screen: boolean };

const isBlock = (name: string) => blocks.some((b) => b.slug === name);

/** Everything the playground can start from. */
export const samples: Sample[] = [
  // a few components show a block as an example: that one is listed once, as the block
  ...components.flatMap((c) => c.examples.filter((e) => !isBlock(e.name)).map((e, i) => ({ name: e.name, title: i === 0 ? c.title : `${c.title}: ${(e.title ?? e.name).toLowerCase()}`, screen: !!e.frame }))),
  ...blocks.map((b) => ({ name: b.slug, title: `${b.title} (block)`, screen: true })),
];

export const samplePath = (name: string) => (isBlock(name) ? `components/blocks/${name}.tsx` : `examples/${name}.tsx`);
