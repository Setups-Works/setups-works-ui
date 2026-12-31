import { Footprints, HeartPulse, Moon } from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";

export default function MetricCardDemo() {
  return (
    <div className="grid w-full max-w-[640px] gap-3 sm:grid-cols-3">
      <MetricCard label="Steps" value="7,412" note="12% more than usual" icon={<Footprints />} tint="green" points={[5200, 6100, 8300, 4900, null, 9100, 7412]} />
      <MetricCard label="Sleep" value="6 h 53 min" note="About the same as usual" icon={<Moon />} tint="violet" points={[410, 432, 388, 460, 401, 420, 413]} />
      <MetricCard label="Resting heart rate" value={null} note="Nothing recorded today" icon={<HeartPulse />} tint="red" points={[61, 60, 62, 61, 60, 59, null]} />
    </div>
  );
}
