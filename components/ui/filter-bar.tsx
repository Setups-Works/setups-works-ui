"use client";

import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/** Filter fields in a row (two per line on phones) with a "Clear filters" button at the end. */
export function FilterBar({ children, onClear, canClear, className }: { children: React.ReactNode; onClear?: () => void; canClear?: boolean; className?: string }) {
  return (
    <div className={cn("grid grid-cols-2 gap-3 md:flex md:flex-wrap md:items-end [&>*]:md:w-[220px]", className)}>
      {children}
      {onClear && (
        <Button variant="ghost" onClick={onClear} disabled={!canClear} className="self-end justify-self-start md:w-auto">
          <X aria-hidden className="size-4 shrink-0" />
          Clear filters
        </Button>
      )}
    </div>
  );
}
