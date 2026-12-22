"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Sheet } from "@/components/ui/sheet";

export default function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Edit medicine
      </Button>
      <Sheet open={open} onOpenChange={setOpen} title="Paracetamol 650 mg" description="Changes apply to new bills only.">
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            setOpen(false);
          }}
        >
          <Field label="Name" required>
            <Input defaultValue="Paracetamol 650 mg" />
          </Field>
          <Field label="Tablets in a strip">
            <Input inputMode="numeric" defaultValue="15" />
          </Field>
          <Button type="submit" className="self-end">
            Save
          </Button>
        </form>
      </Sheet>
    </>
  );
}
