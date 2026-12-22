import { Progress } from "@/components/ui/progress";

export default function ProgressDemo() {
  return (
    <div className="w-full max-w-[320px]">
      <p className="mb-2 flex justify-between text-[13px]">
        <span className="font-medium">Shop set-up</span>
        <span className="text-ink-3">4 of 6 done</span>
      </p>
      <Progress label="Shop set-up" value={4} max={6} />
    </div>
  );
}
