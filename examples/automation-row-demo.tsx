"use client";

import { Mail } from "lucide-react";
import { useState } from "react";
import { AutomationRow } from "@/components/ui/automation-row";
import { toast } from "@/components/ui/toast";

export default function AutomationRowDemo() {
  const [on, setOn] = useState({ brief: true, mail: false });
  const say = (what: string) => () => void toast(what);
  return (
    <ul className="w-full max-w-[640px] divide-y divide-line rounded-card bg-raised shadow-[inset_0_0_0_1px_var(--line)]">
      <AutomationRow
        title="Morning brief"
        when="Every weekday at 8 am · Next: tomorrow"
        reads="To-dos, Calendar"
        enabled={on.brief}
        onEnabledChange={(brief) => setOn({ ...on, brief })}
        onRun={say("It would run now.")}
        onEdit={say("Its form opens here.")}
        onDelete={say("Ask before deleting.")}
        runs={[
          { id: "2", when: "Today, 8 am", summary: "Two things are due, and the dentist is at 4 pm.", href: "#result" },
          { id: "1", when: "Yesterday, 8 am", summary: "The calendar couldn’t be reached.", failed: true },
        ]}
      />
      <AutomationRow icon={<Mail />} title="File supplier bills" when="When an email mentions “invoice”" reads="Inbox" enabled={on.mail} onEnabledChange={(mail) => setOn({ ...on, mail })} onRun={say("It would run now.")} onEdit={say("Its form opens here.")} onDelete={say("Ask before deleting.")} problem="Your mail is no longer connected. Connect it again to carry on." />
    </ul>
  );
}
