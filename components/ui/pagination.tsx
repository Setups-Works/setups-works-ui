"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** "Showing 51–100 of 312" for an API page envelope (page is 0-based). */
export function pageRangeText(page: number, size: number, total: number, noun = "entries"): string {
  if (total <= 0) return `No ${noun}`;
  const first = page * size + 1;
  const last = Math.min(total, (page + 1) * size);
  return `Showing ${first}–${last} of ${total}`;
}

/** Range text and Previous / Next. `page` is 0-based. Hidden when there is nothing to page. */
export function Pagination({
  page,
  size,
  totalItems,
  totalPages,
  onPageChange,
  busy,
  noun,
  previousLabel = "Previous",
  nextLabel = "Next",
}: {
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  busy?: boolean;
  noun?: string;
  previousLabel?: string;
  nextLabel?: string;
}) {
  if (totalItems <= 0) return null;
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-2 text-[12.5px] text-ink-3">
      <span aria-live="polite">{pageRangeText(page, size, totalItems, noun)}</span>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={page === 0 || busy} onClick={() => onPageChange(page - 1)}>
          <ArrowLeft aria-hidden className="size-4 shrink-0" />
          {previousLabel}
        </Button>
        <Button variant="outline" size="sm" disabled={page + 1 >= totalPages || busy} onClick={() => onPageChange(page + 1)}>
          {nextLabel}
          <ArrowRight aria-hidden className="size-4 shrink-0" />
        </Button>
      </div>
    </nav>
  );
}
