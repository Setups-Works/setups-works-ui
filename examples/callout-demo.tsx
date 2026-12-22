import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";

export default function CalloutDemo() {
  return (
    <div className="flex w-full max-w-[480px] flex-col gap-2.5">
      <Callout title="Two devices are signed in">You can sign out the other one in Settings.</Callout>
      <Callout tone="success">Everything is synced.</Callout>
      <Callout
        tone="warning"
        title="12 packs expire this month"
        action={
          <Button variant="outline" size="sm">
            See packs
          </Button>
        }
      />
      <Callout tone="critical">Couldn’t save that. Try again.</Callout>
    </div>
  );
}
