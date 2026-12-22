"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">Add customer</Button>
      </DialogTrigger>
      <DialogContent
        title="Add customer"
        description="You can fill in the rest later."
        footer={
          <>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button>Add customer</Button>
            </DialogClose>
          </>
        }
      >
        <Field label="Name" required>
          <Input />
        </Field>
        <Field label="Mobile number" optional>
          <Input prefix="+91" inputMode="tel" />
        </Field>
      </DialogContent>
    </Dialog>
  );
}
