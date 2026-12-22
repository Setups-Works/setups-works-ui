import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">Small</Button>
      <Button>Medium</Button>
      <Button size="lg">Large</Button>
      <Button variant="outline" size="icon" aria-label="Add item">
        <Plus aria-hidden className="size-4" />
      </Button>
    </div>
  );
}
