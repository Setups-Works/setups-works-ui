import { Checkbox } from "@/components/ui/checkbox";

export default function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3 text-[14px]">
      <label className="flex items-center gap-2.5">
        <Checkbox defaultChecked /> Print a copy for the shop
      </label>
      <label className="flex items-center gap-2.5">
        <Checkbox /> Send the bill by SMS
      </label>
      <label className="flex items-center gap-2.5 text-ink-3">
        <Checkbox disabled /> Add to monthly refill
      </label>
    </div>
  );
}
