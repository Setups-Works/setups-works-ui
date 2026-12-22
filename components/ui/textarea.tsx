"use client";

import { forwardRef } from "react";
import { useFieldControl } from "@/components/ui/field";
import { cn } from "@/lib/utils";
import { controlClass } from "@/components/ui/input";

export const Textarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(function Textarea(
  { className, ...rest },
  ref,
) {
  const props = useFieldControl(rest);
  return <textarea ref={ref} className={cn(controlClass, "min-h-20 resize-y px-3 py-2 text-[14px] leading-relaxed", className)} {...props} />;
});
