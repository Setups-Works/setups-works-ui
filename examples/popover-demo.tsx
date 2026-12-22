"use client";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Batch details</Button>
      </PopoverTrigger>
      <PopoverContent align="center" className="w-[240px] p-4">
        <dl className="grid grid-cols-2 gap-y-2 text-[13px]">
          <dt className="text-ink-3">Batch</dt>
          <dd className="text-right font-mono">A2291</dd>
          <dt className="text-ink-3">Expires</dt>
          <dd className="text-right font-mono">03/27</dd>
          <dt className="text-ink-3">In stock</dt>
          <dd className="text-right font-mono">140</dd>
        </dl>
      </PopoverContent>
    </Popover>
  );
}
