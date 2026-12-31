import { UsageMeter } from "@/components/ui/usage-meter";

export default function UsageMeterDemo() {
  return (
    <div className="grid w-full max-w-[520px] gap-3 sm:grid-cols-2">
      <UsageMeter label="Running" value={3} max={3} note="Pause one to start another" />
      <UsageMeter label="Runs this month" value={42} max={100} note="Starts again on 1 January" />
    </div>
  );
}
