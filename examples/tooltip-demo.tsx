"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function TooltipDemo() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline" size="icon" aria-label="Print">
            <Printer aria-hidden className="size-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Print <span className="font-mono opacity-70">Ctrl P</span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
