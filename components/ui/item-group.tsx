import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ItemGroupProps = {
  icon?: React.ReactNode;
  title: string;
  /** Goes to the page these come from. */
  open: { label: string; href: string };
  /** A small line under the items: “2 more in your list”. */
  note?: string;
  /** Said in place of the rows when there are none. */
  empty?: string;
  /** ItemRow elements. */
  children?: React.ReactNode;
  className?: string;
};

/** A few of the person’s own items, shown inside a reply, with a way to the real page. */
export function ItemGroup({ icon, title, open, note, empty, children, className }: ItemGroupProps) {
  return (
    <section aria-label={title} className={cn("w-full rounded-card bg-raised p-4 shadow-[inset_0_0_0_1px_var(--line-2)]", className)}>
      <p className="flex items-center gap-2 text-[13px] font-medium text-ink-2">
        {icon && (
          <span aria-hidden className="grid size-7 place-items-center rounded-ctl bg-hover [&_svg]:size-3.5">
            {icon}
          </span>
        )}
        {title}
      </p>
      {empty ? <p className="mt-2.5 rounded-ctl bg-hover px-3 py-2 text-[13.5px] text-ink-2">{empty}</p> : <ul className="mt-2.5 flex flex-col gap-2">{children}</ul>}
      {note && <p className="mt-2 text-[12.5px] text-ink-3">{note}</p>}
      <Button variant="outline" asChild className="mt-3">
        <a href={open.href}>
          {open.label} <ArrowRight aria-hidden className="size-3.5" />
        </a>
      </Button>
    </section>
  );
}

/** One item. The words open it; a tick can go before them, a menu after, and an editor below. */
export function ItemRow({ title, detail, done, href, before, after, below }: { title: string; detail?: React.ReactNode; done?: boolean; href: string; before?: React.ReactNode; after?: React.ReactNode; below?: React.ReactNode }) {
  return (
    <li className="rounded-ctl bg-hover">
      <div className="flex items-center">
        {before && <span className="shrink-0 pl-3">{before}</span>}
        <a href={href} className="flex min-w-0 flex-1 flex-col rounded-ctl px-3 py-2 hover:bg-press">
          <span className={cn("line-clamp-2 text-[14px] font-medium", done && "text-ink-3 line-through")}>{title}</span>
          {detail && <span className="text-[12px] text-ink-3">{detail}</span>}
        </a>
        {after && <span className="flex shrink-0 items-center gap-1 px-1.5">{after}</span>}
      </div>
      {below}
    </li>
  );
}
