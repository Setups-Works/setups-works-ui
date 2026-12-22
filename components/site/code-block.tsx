import { codeToHtml } from "shiki";
import { CopyButton } from "@/components/site/copy-button";
import { cn } from "@/lib/utils";

export async function CodeBlock({ code, lang = "tsx", title, className }: { code: string; lang?: "tsx" | "css" | "bash" | "json"; title?: string; className?: string }) {
  const text = code.trim();
  const html = await codeToHtml(text, { lang, themes: { light: "github-light", dark: "github-dark" }, defaultColor: false });
  return (
    <figure className={cn("relative min-w-0 overflow-hidden rounded-tile bg-side shadow-[inset_0_0_0_1px_var(--line)]", className)}>
      {title && <figcaption className="border-b border-line px-4 py-2 font-mono text-[12px] text-ink-3">{title}</figcaption>}
      <div className="absolute top-1 right-1 rounded-tab bg-side">
        <CopyButton text={text} />
      </div>
      <div tabIndex={0} role="region" aria-label={title ?? "Code"} className="max-h-[480px] overflow-auto p-4 pr-12 font-mono text-[12.5px] leading-[1.65] [&_code]:font-mono" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
