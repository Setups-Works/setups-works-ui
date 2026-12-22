import { llmsFull } from "@/lib/markdown";

export const dynamic = "force-static";
export const GET = async () => new Response(await llmsFull(), { headers: { "content-type": "text/plain; charset=utf-8" } });
