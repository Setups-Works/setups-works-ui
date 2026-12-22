import { CircleCheck, CircleX, Info, TriangleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

const CALLOUT = {
  info: { Icon: Info, tone: "text-data" },
  success: { Icon: CircleCheck, tone: "text-success" },
  warning: { Icon: TriangleAlert, tone: "text-warning" },
  critical: { Icon: CircleX, tone: "text-critical" },
} as const;

/** Inline message. Colour is never the only signal: there is always an icon and text. */
export function Callout({
  tone = "info",
  title,
  children,
  action,
  className,
 
}: {
  tone?: keyof typeof CALLOUT;
  title?: React.ReactNode;
  children?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  const { Icon, tone: color } = CALLOUT[tone];
  return (
    <div
      role={tone === "critical" ? "alert" : "status"}
      className={cn("flex gap-2.5 rounded-tile bg-side px-3 py-2.5 text-[13px] shadow-[inset_0_0_0_1px_var(--line)]", className)}
    >
      <Icon className={cn("mt-0.5 size-4 shrink-0", color)} aria-hidden />
      <div className="min-w-0 flex-1">
        {title && <p className="font-medium text-ink">{title}</p>}
        {children && <div className="text-ink-2">{children}</div>}
      </div>
      {action && <div className="shrink-0 self-center">{action}</div>}
    </div>
  );
}
