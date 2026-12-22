import { readSource } from "@/lib/source";
import { samplePath, samples } from "@/lib/samples";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => samples.map((s) => ({ name: `${s.name}.tsx` }));

/** The source of one example, as plain text. The playground starts from it. */
export async function GET(_: Request, { params }: { params: Promise<{ name: string }> }) {
  const code = await readSource(samplePath((await params).name.replace(/\.tsx$/, "")));
  return new Response(code, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
