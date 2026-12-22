import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function CardDemo() {
  return (
    <Card className="w-full max-w-[340px]">
      <h3 className="text-[15px] font-semibold">Backups</h3>
      <p className="mt-1 text-[13.5px] text-ink-3">Last copied today at 6:40 pm. We keep 30 days.</p>
      <Button variant="outline" size="sm" className="mt-4">
        Back up now
      </Button>
    </Card>
  );
}
