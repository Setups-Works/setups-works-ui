import { Badge } from "@/components/ui/badge";

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Draft</Badge>
      <Badge tint="green">Paid</Badge>
      <Badge tint="amber">Exp 03/27</Badge>
      <Badge tint="red">Overdue</Badge>
      <Badge tint="blue">Schedule H</Badge>
      <Badge tint="violet">Schedule H1</Badge>
      <Badge tint="pink">Personal</Badge>
    </div>
  );
}
