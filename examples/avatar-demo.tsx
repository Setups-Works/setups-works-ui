import { Avatar, AvatarGroup } from "@/components/ui/avatar";

const TEAM = [{ name: "Asha Raman" }, { name: "Karthik S" }, { name: "Meena Iyer" }, { name: "Ravi Kumar" }, { name: "Divya N" }];

export default function AvatarDemo() {
  return (
    <div className="flex items-center gap-6">
      <Avatar name="Asha Raman" size="sm" />
      <Avatar name="Asha Raman" />
      <Avatar name="Asha Raman" size="lg" />
      <AvatarGroup people={TEAM} max={3} />
    </div>
  );
}
