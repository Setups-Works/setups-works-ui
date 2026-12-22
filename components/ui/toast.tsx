"use client";

import { CircleCheck, CircleX, Info, LoaderCircle, TriangleAlert } from "lucide-react";
import { Toaster as Sonner, type ToasterProps } from "sonner";

export { toast } from "sonner";

/** Render once near the root, then call `toast("Saved.")` from anywhere. */
export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-right"
      icons={{
        success: <CircleCheck className="size-4 text-success" />,
        info: <Info className="size-4 text-data" />,
        warning: <TriangleAlert className="size-4 text-warning" />,
        error: <CircleX className="size-4 text-critical" />,
        loading: <LoaderCircle className="size-4 animate-spin" />,
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast: "flex w-[340px] max-w-full items-center gap-2.5 rounded-tile bg-raised px-3.5 py-3 text-[13.5px] text-ink shadow-pop",
          content: "min-w-0 flex-1",
          title: "font-medium",
          description: "text-[12.5px] text-ink-3",
          actionButton: "h-7 shrink-0 rounded-tab px-2.5 text-[12.5px] font-medium shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-hover",
        },
      }}
      {...props}
    />
  );
}
