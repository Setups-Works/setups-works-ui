import { Separator } from "@/components/ui/separator";

export default function SeparatorDemo() {
  return (
    <div className="w-full max-w-[280px] text-[13.5px]">
      <p className="font-medium">Branch</p>
      <p className="text-ink-3">Main counter, ground floor</p>
      <Separator className="my-4" />
      <div className="flex gap-3 text-ink-2">
        Stock <Separator orientation="vertical" /> Sales <Separator orientation="vertical" /> Staff
      </div>
    </div>
  );
}
