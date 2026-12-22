import type { Metadata } from "next";
import { loadDemo } from "@/components/site/preview";
import { blocks } from "@/content/blocks";
import { components } from "@/content/components";

export const dynamicParams = false;
const framed = new Set([...blocks.map((b) => b.slug), ...components.flatMap((c) => c.examples.filter((e) => e.frame).map((e) => e.name))]);
export const generateStaticParams = () => [...framed].map((name) => ({ name }));

// these are the insides of the previews, not pages to find in a search engine
export const metadata: Metadata = { title: "Preview", robots: { index: false } };

export default async function View({ params }: { params: Promise<{ name: string }> }) {
  const { Demo } = await loadDemo((await params).name);
  return <Demo />;
}
