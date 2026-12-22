import type { Metadata } from "next";
import { CodeBlock } from "@/components/site/code-block";
import { C, Doc, H2, H3, List, P, RefTable } from "@/components/site/doc";
import { InstallCommand } from "@/components/site/install";
import { Preview } from "@/components/site/preview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { components } from "@/content/components";
import { componentPrompt } from "@/lib/prompts";
import { dependenciesOf, itemUrl } from "@/lib/registry";
import { readSource } from "@/lib/source";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => components.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return components.find((c) => c.slug === slug)!;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await find(params);
  return { title: c.title, description: c.description, alternates: { canonical: `/docs/components/${c.slug}`, types: { "text/markdown": `/docs/components/${c.slug}.md` } } };
}

export default async function Page({ params }: Props) {
  const c = await find(params);
  const file = `components/ui/${c.slug}.tsx`;
  const [source, needs] = await Promise.all([readSource(file), dependenciesOf(c.slug)]);
  const names = [...source.matchAll(/^export (?:async )?(?:function|const) ([A-Z]\w*|use[A-Z]\w*)/gm)].map((m) => m[1]);
  const [main, ...more] = c.examples;
  return (
    <Doc href={`/docs/components/${c.slug}`} title={c.title} lead={c.description} markdown={`/docs/components/${c.slug}.md`}>
      <Preview name={main!.name} title={c.title} frame={main!.frame} height={560} />

      <H2>Installation</H2>
      <Tabs defaultValue="cli">
        <TabsList>
          <TabsTrigger value="cli">Command</TabsTrigger>
          <TabsTrigger value="manual">Manual</TabsTrigger>
        </TabsList>
        <TabsContent value="cli">
          <InstallCommand urls={[itemUrl(c.slug)]} prompt={componentPrompt(c)} />
        </TabsContent>
        <TabsContent value="manual" className="flex flex-col gap-4">
          {needs.npm.length > 0 && <CodeBlock lang="bash" code={`npm install ${needs.npm.join(" ")}`} />}
          {needs.items.length > 0 && (
            <P className="my-0">
              It also uses{" "}
              {needs.items.map((i, n) => (
                <span key={i}>
                  {n > 0 && ", "}
                  <C>{i}</C>
                </span>
              ))}
              . Add those the same way.
            </P>
          )}
          <CodeBlock title={file} code={source} />
        </TabsContent>
      </Tabs>

      <H2>Usage</H2>
      <div className="flex flex-col gap-4">
        <CodeBlock code={`import { ${names.join(", ")} } from "@/components/ui/${c.slug}";`} />
        <CodeBlock code={c.usage} />
      </div>

      {c.rules && (
        <>
          <H2>Guidance</H2>
          <List items={c.rules} />
        </>
      )}

      {more.length > 0 && <H2>Examples</H2>}
      {more.map((e) => (
        <section key={e.name}>
          <H3>{e.title ?? e.name}</H3>
          <Preview name={e.name} title={e.title ?? c.title} frame={e.frame} />
        </section>
      ))}

      {c.props && (
        <>
          <H2>Props</H2>
          <RefTable head={["Prop", "Type", "What it does"]} rows={c.props.map(([name, type, what]) => [name, <C key="t">{type}</C>, what])} />
        </>
      )}
    </Doc>
  );
}
