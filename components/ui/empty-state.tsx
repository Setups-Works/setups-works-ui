import { cn } from "@/lib/utils";

export function EmptyState({ title, description, action, className }: { title: React.ReactNode; /** For a whole empty page: the title grows and this says what to do. */ description?: React.ReactNode; action?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center gap-3 py-10 text-center text-[13.5px] text-ink-3", className)}>
      {description ? (
        <div className="flex flex-col gap-1.5">
          <p className="text-[18px] font-semibold tracking-[-0.01em] text-ink">{title}</p>
          <p className="max-w-[44ch] text-[14px]">{description}</p>
        </div>
      ) : (
        <p>{title}</p>
      )}
      {action}
    </div>
  );
}
