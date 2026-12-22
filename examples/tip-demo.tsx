import { Tip } from "@/components/ui/tip";

export default function TipDemo() {
  return <Tip className="max-w-[520px]" today="2026-12-22" tips={["Press ? to see every keyboard shortcut.", "Type “Call the bank tomorrow at 4pm p2” in a task box. The date and priority are picked out for you.", "Pin a note to keep it at the top."]} />;
}
