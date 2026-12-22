import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function EmptyStateDemo() {
  return <EmptyState title="No bills on hold." action={<Button variant="outline">Start a bill</Button>} />;
}
