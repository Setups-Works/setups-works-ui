import { CalendarDays, FileText, Mail } from "lucide-react";
import { ActivityLine } from "@/components/ui/activity-line";

export default function ActivityLineDemo() {
  return (
    <div className="flex w-full max-w-[380px] flex-col gap-2">
      <ActivityLine icon={<FileText />} state="done">
        Read 3 notes
      </ActivityLine>
      <ActivityLine icon={<CalendarDays />} state="running">
        Checking your calendar…
      </ActivityLine>
      <ActivityLine icon={<Mail />} state="error">
        Couldn’t reach your mail
      </ActivityLine>
    </div>
  );
}
