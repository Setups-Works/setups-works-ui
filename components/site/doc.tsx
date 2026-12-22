import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { CopyPage } from "@/components/site/copy-page";
import { docsNav } from "@/content/nav";
import { cn } from "@/lib/utils";

const pages = docsNav.flatMap((s) => s.items);

/** One docs page: title, lead, body, and the pages either side. */
export function Doc({ href, title, lead, markdown, children }: { href: string; title: string; lead: string; /** Where this page is as Markdown. */ markdown?: string; children: React.ReactNode }) {
  const at = pages.findIndex((p) => p.href === href);
  const previous = pages[at - 1];
  const next = pages[at + 1];
  const link = "inline-flex h-9 items-center gap-1.5 rounded-ctl px-3 text-[13.5px] text-ink-2 shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover hover:text-ink";
  return (
    <article data-doc className="min-w-0">
      <header className="mb-8">
        <h1 className="font-display text-[clamp(28px,3vw,34px)] leading-[1.1] font-semibold tracking-[-0.022em]">{title}</h1>
        <p className="mt-3 max-w-[60ch] text-[16px] text-ink-2">{lead}</p>
        {markdown && (
          <div className="mt-4">
            <CopyPage href={markdown} />
          </div>
        )}
      </header>
      {children}
      <nav aria-label="More pages" className="mt-16 flex justify-between gap-3 border-t border-line pt-6">
        {previous ? (
          <Link href={previous.href} className={link}>
            <ArrowLeft aria-hidden className="size-4" /> {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={next.href} className={link}>
            {next.title} <ArrowRight aria-hidden className="size-4" />
          </Link>
        )}
      </nav>
    </article>
  );
}

const idOf = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export function H2({ children }: { children: string }) {
  return (
    <h2 id={idOf(children)} className="mt-12 mb-4 font-display text-[21px] font-semibold tracking-[-0.018em]">
      {children}
    </h2>
  );
}
export function H3({ children }: { children: string }) {
  return (
    <h3 id={idOf(children)} className="mt-8 mb-3 text-[15px] font-semibold">
      {children}
    </h3>
  );
}
export function P({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("my-3 max-w-[68ch] text-[15px] leading-relaxed text-ink-2", className)} {...props} />;
}
export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="my-4 flex max-w-[68ch] list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed text-ink-2 marker:text-ink-4">
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}
export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="font-medium text-ink underline decoration-line-3 underline-offset-4 hover:decoration-ink">
      {children}
    </Link>
  );
}
export function C({ children }: { children: React.ReactNode }) {
  return <code className="rounded-xs bg-sunken px-1.5 py-0.5 font-mono text-[0.88em] text-ink">{children}</code>;
}
/** A plain reference table. `mono` sets the first column as code. */
export function RefTable({ head, rows, mono = true }: { head: string[]; rows: React.ReactNode[][]; mono?: boolean }) {
  return (
    <div tabIndex={0} role="region" aria-label={head.join(", ")} className="relative my-4 overflow-x-auto rounded-tile shadow-[inset_0_0_0_1px_var(--line)]">
      <table className="w-full border-collapse text-left text-[13.5px]">
        <thead className="bg-side">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="h-9 px-3 text-[12.5px] font-medium whitespace-nowrap text-ink-3">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j} className={cn("px-3 py-2.5 align-top", j === 0 && (mono ? "font-mono text-[12.5px] font-medium" : "font-medium"), j > 0 && "min-w-[140px] text-ink-2")}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
