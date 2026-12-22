import { Announcement } from "@/components/ui/announcement";

export default function AnnouncementDemo() {
  return (
    <div className="flex w-full max-w-[560px] flex-col gap-3">
      <Announcement id="demo-info">Shared journals are here. Invite someone from any entry.</Announcement>
      <Announcement id="demo-warning" tone="warning">
        We are moving servers on Sunday from 2 am to 3 am. You can still read, but not save.
      </Announcement>
    </div>
  );
}
