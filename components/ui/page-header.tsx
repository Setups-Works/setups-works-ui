import { cn } from "@/lib/utils";

export function PageHeader({ as: Heading = "h1", eyebrow, title, description, actions, className }: { /** Use h2 when the page already has a heading. */ as?: "h1" | "h2"; eyebrow?: React.ReactNode; title: React.ReactNode; description?: React.ReactNode; actions?: React.ReactNode; className?: string }) {
  return (
    <header className={cn("mb-[18px] flex flex-wrap items-start justify-between gap-3", className)}>
      <div className="min-w-0">
        {eyebrow && <p className="mb-1.5 text-[12.5px] text-ink-3">{eyebrow}</p>}
        <Heading className="font-display text-[clamp(26px,3vw,32px)] leading-[1.1] font-semibold tracking-[-0.022em] text-ink">{title}</Heading>
        {description && <p className="mt-2 max-w-[62ch] text-[14px] text-ink-3">{description}</p>}
      </div>
      {actions && <div className="flex max-w-full shrink-0 flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
