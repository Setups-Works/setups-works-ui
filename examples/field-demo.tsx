"use client";

import { useState } from "react";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function FieldDemo() {
  const [pin, setPin] = useState("6000");
  return (
    <FieldGroup title="Shop address" description="Printed on every bill." className="w-full max-w-[360px]">
      <Field label="Street" required>
        <Input defaultValue="12 Gandhi Road" />
      </Field>
      <Field label="PIN code" required error={/^\d{6}$/.test(pin) ? undefined : "Enter all 6 digits."}>
        <Input inputMode="numeric" maxLength={6} value={pin} onChange={(e) => setPin(e.target.value)} />
      </Field>
      <Field label="Landmark" optional hint="Helps delivery staff find you.">
        <Input placeholder="Near the bus stand" />
      </Field>
    </FieldGroup>
  );
}
