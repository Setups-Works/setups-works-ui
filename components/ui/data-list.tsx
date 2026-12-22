"use client";

import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";

const MD = "(min-width: 768px)";

export type DataColumn<T> = {
  id: string;
  header: React.ReactNode;
  /** CSS grid track, e.g. "170px" or "minmax(0,2fr)". */
  track: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
};

type DataListProps<T> = {
  items: readonly T[];
  getKey: (row: T) => string;
  columns: DataColumn<T>[];
  /** The two-line layout for phones and for compact mode: what happened first, then the details. */
  stacked: (row: T) => React.ReactNode;
  /** Force the two-line layout (e.g. while a detail panel takes half the width). */
  compact?: boolean;
  /** Rows become buttons when set; the selected one is highlighted. */
  onSelect?: (row: T) => void;
  selectedKey?: string | null;
  loading?: boolean;
  emptyTitle: React.ReactNode;
};

/**
 * The list body: hairline-framed rows with a header strip, columns from 768 px, two lines per row below that or when
 * compact. Rows are real buttons (keyboard: Tab and Enter) when onSelect is given. Server paging and sorting stay with
 * the caller (TanStack Query hooks), so this never holds server data.
 */
export function DataList<T>({ items, getKey, columns, stacked, compact, onSelect, selectedKey, loading, emptyTitle }: DataListProps<T>) {
  const wide = useMediaQuery(MD) && !compact;
  if (loading) {
    return (
      <div className="flex flex-col gap-2" aria-busy="true" aria-label="Loading">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-12 animate-pulse rounded-ctl bg-hover" />
        ))}
      </div>
    );
  }
  if (items.length === 0) {
    return <div className="flex flex-col items-center gap-3 rounded-tile py-10 text-center text-[13.5px] text-ink-3 shadow-[inset_0_0_0_1px_var(--line)]">{emptyTitle}</div>;
  }
  const tracks = columns.map((c) => c.track).join(" ");
  const rowClass = (key: string) =>
    cn("w-full px-4 py-2.5 text-left", onSelect && "hover:bg-hover", wide ? "grid min-h-10 items-center gap-3" : "flex flex-col gap-1", selectedKey === key && "bg-accent-wash");
  return (
    <div className="overflow-hidden rounded-tile shadow-[inset_0_0_0_1px_var(--line)]">
      {wide && (
        <div className="grid gap-3 border-b border-line bg-side px-4 py-2 text-[12.5px] font-medium text-ink-3" style={{ gridTemplateColumns: tracks }} aria-hidden="true">
          {columns.map((c) => (
            <span key={c.id} className={c.className}>
              {c.header}
            </span>
          ))}
        </div>
      )}
      <ul className="flex flex-col divide-y divide-line">
        {items.map((row) => {
          const key = getKey(row);
          const body = wide
            ? columns.map((c) => (
                <span key={c.id} className={cn("min-w-0", c.className)}>
                  {c.cell(row)}
                </span>
              ))
            : stacked(row);
          return (
            <li key={key}>
              {onSelect ? (
                <button type="button" onClick={() => onSelect(row)} aria-current={selectedKey === key ? "true" : undefined} className={rowClass(key)} style={wide ? { gridTemplateColumns: tracks } : undefined}>
                  {body}
                </button>
              ) : (
                <div className={rowClass(key)} style={wide ? { gridTemplateColumns: tracks } : undefined}>
                  {body}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
