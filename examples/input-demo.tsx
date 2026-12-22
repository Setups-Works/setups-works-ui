import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input, PasswordInput } from "@/components/ui/input";

export default function InputDemo() {
  return (
    <div className="flex w-full max-w-[340px] flex-col gap-4">
      <Field label="Mobile number">
        <Input
          prefix="+91"
          inputMode="tel"
          defaultValue="98765 43210"
          suffix={
            <Button variant="ghost" size="sm">
              Verify
            </Button>
          }
        />
      </Field>
      <Field label="Password">
        <PasswordInput placeholder="At least 12 characters" autoComplete="off" />
      </Field>
      <Field label="Shop code">
        <Input disabled value="TN-0042" readOnly />
      </Field>
    </div>
  );
}
