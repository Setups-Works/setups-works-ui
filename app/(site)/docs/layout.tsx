import type { ReactNode } from "react";
import { DocsNav } from "@/components/site/docs-nav";
import { Toc } from "@/components/site/toc";
import { docsNav } from "@/content/nav";

export default function DocsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto grid max-w-[1400px] px-4 sm:px-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-10 xl:grid-cols-[220px_minmax(0,1fr)_200px]">
      <aside className="sticky top-14 hidden h-[calc(100dvh-56px)] overflow-y-auto overscroll-contain py-8 pr-2 md:block">
        <DocsNav sections={docsNav} />
      </aside>
      <main className="mx-auto w-full max-w-[800px] min-w-0 py-10">{children}</main>
      <aside className="sticky top-14 hidden h-[calc(100dvh-56px)] overflow-y-auto py-10 xl:block">
        <Toc />
      </aside>
    </div>
  );
}
