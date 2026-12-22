import { Field } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";

export default function TextareaDemo() {
  return (
    <Field label="Note for the pharmacist" optional className="w-full max-w-[360px]">
      <Textarea placeholder="Patient prefers sugar-free syrup" />
    </Field>
  );
}
