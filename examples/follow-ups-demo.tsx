"use client";

import { FollowUps } from "@/components/ui/follow-ups";
import { toast } from "@/components/ui/toast";

export default function FollowUpsDemo() {
  return <FollowUps items={["What about next week?", "Add both to my to-dos", "Make it shorter"]} onPick={(text) => void toast(`Sent: ${text}`)} />;
}
