"use client";

import { GripVertical } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type SortableListProps<T> = {
  items: readonly T[];
  getId: (item: T) => string;
  /** Names the item for screen readers. */
  getLabel: (item: T) => string;
  onReorder: (items: T[]) => void;
  children: (item: T) => React.ReactNode;
  className?: string;
};

/** A list you put in your own order. Drag the grip with a mouse or a finger, or focus it and press ↑ and ↓. */
export function SortableList<T>({ items, getId, getLabel, onReorder, children, className }: SortableListProps<T>) {
  const list = useRef<HTMLUListElement>(null);
  const [dragging, setDragging] = useState<string | null>(null);
  const [said, setSaid] = useState("");

  const move = (id: string, to: number) => {
    const from = items.findIndex((i) => getId(i) === id);
    if (from < 0 || to < 0 || to >= items.length || to === from) return;
    const next = [...items];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item!);
    onReorder(next);
    setSaid(`${getLabel(item!)} is now ${to + 1} of ${items.length}.`);
  };

  return (
    <>
      <ul ref={list} className={cn("flex w-full flex-col", className)}>
        {items.map((item, index) => {
          const id = getId(item);
          return (
            <li key={id} className={cn("flex items-center gap-1 rounded-ctl", dragging === id && "bg-raised shadow-pop")}>
              <button
                type="button"
                aria-label={`Move ${getLabel(item)}`}
                title="Drag, or press ↑ and ↓"
                className="grid size-8 shrink-0 cursor-grab touch-none place-items-center rounded-tab text-ink-3 hover:bg-hover hover:text-ink active:cursor-grabbing pointer-coarse:size-10"
                onKeyDown={(e) => {
                  if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
                  e.preventDefault();
                  const grip = e.currentTarget;
                  move(id, index + (e.key === "ArrowUp" ? -1 : 1));
                  requestAnimationFrame(() => grip.focus()); // moving the row in the page can drop focus
                }}
                onPointerDown={(e) => {
                  if (e.button !== 0) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setDragging(id);
                }}
                onPointerMove={(e) => {
                  if (dragging !== id || !list.current) return;
                  const over = [...list.current.children].findIndex((row) => {
                    const box = row.getBoundingClientRect();
                    return e.clientY >= box.top && e.clientY <= box.bottom;
                  });
                  if (over < 0 || over === index) return;
                  // wait until the pointer is past the middle, so rows of different heights don’t swap back and forth
                  const box = list.current.children[over]!.getBoundingClientRect();
                  const middle = box.top + box.height / 2;
                  if (over > index ? e.clientY > middle : e.clientY < middle) move(id, over);
                }}
                onLostPointerCapture={() => setDragging(null)}
              >
                <GripVertical aria-hidden className="size-4" />
              </button>
              <div className="min-w-0 flex-1">{children(item)}</div>
            </li>
          );
        })}
      </ul>
      <p role="status" className="sr-only">
        {said}
      </p>
    </>
  );
}
