import { markdownPages } from "@/lib/markdown";

// Served at /docs/agents.md, /docs/components/<name>.md and /blocks/<name>.md by the rewrites in next.config.ts.
export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(markdownPages).map((name) => ({ name }));

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  return new Response(await markdownPages[(await params).name]!(), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
