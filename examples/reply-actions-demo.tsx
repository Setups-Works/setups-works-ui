"use client";

import { ReplyActions } from "@/components/ui/reply-actions";
import { toast } from "@/components/ui/toast";

const REPLY = "Two things are left for today: the November invoice, and the train tickets.";

export default function ReplyActionsDemo() {
  return (
    <div className="flex w-full max-w-[460px] flex-col gap-2">
      <p className="text-[14px]">{REPLY}</p>
      <ReplyActions text={REPLY} onSaveNote={async () => true} onRedo={() => void toast("It would be written again.")} onBranch={() => void toast("A sub chat opens here.")} />
    </div>
  );
}
