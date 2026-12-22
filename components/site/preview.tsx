import { CodeBlock } from "@/components/site/code-block";
import { PlaygroundLink } from "@/components/site/playground-link";
import { Frame } from "@/components/site/frame";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { readSource } from "@/lib/source";
import { samplePath } from "@/lib/samples";

/** Loads an example or a block by file name. */
export async function loadDemo(name: string): Promise<{ Demo: React.ComponentType; code: string }> {
  const path = samplePath(name);
  const [module, code] = await Promise.all([
    path.startsWith("components/") ? import(`@/components/blocks/${name}.tsx`) : import(`@/examples/${name}.tsx`),
    readSource(path),
  ]);
  return { Demo: module.default, code };
}

/** A live example with its source one tab away. */
export async function Preview({ name, title, frame, height = 460 }: { name: string; title: string; frame?: boolean; height?: number }) {
  const { Demo, code } = await loadDemo(name);
  return (
    <Tabs defaultValue="preview">
      <div className="flex items-end justify-between border-b border-line">
        <TabsList className="-mb-px border-b-0">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <PlaygroundLink name={name} />
      </div>
      <TabsContent value="preview">
        {frame ? (
          <Frame name={name} title={title} height={height} />
        ) : (
          <div className="flex min-h-[260px] items-center justify-center rounded-card p-5 shadow-[inset_0_0_0_1px_var(--line)] sm:p-10">
            <Demo />
          </div>
        )}
      </TabsContent>
      <TabsContent value="code">
        <CodeBlock code={code} />
      </TabsContent>
    </Tabs>
  );
}
