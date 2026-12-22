import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";

export default function PageHeaderDemo() {
  return (
    <PageHeader
      as="h2"
      className="mb-0 w-full"
      eyebrow="Inventory"
      title="Medicines"
      description="Every item you stock, with its tax rate and pack size."
      actions={
        <>
          <Button variant="outline">Import</Button>
          <Button>Add medicine</Button>
        </>
      }
    />
  );
}
