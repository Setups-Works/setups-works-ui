import { registryIndex, registryItem, registryNames } from "@/lib/registry";

export const dynamic = "force-static";
export const dynamicParams = false;

export const generateStaticParams = () => ["registry", ...registryNames].map((n) => ({ name: `${n}.json` }));

export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const name = (await params).name.replace(/\.json$/, "");
  const body = name === "registry" ? registryIndex() : await registryItem(name);
  return body ? Response.json(body) : Response.json({ error: "No such item." }, { status: 404 });
}
