import { Snippet } from "@/components/ui/snippet";

const CODE = `export function total(lines: Line[]) {
  // money is kept in paise, so nothing is lost to rounding
  return lines.reduce((sum, l) => sum + l.rate * l.qty, 0);
}`;

export default function SnippetDemo() {
  return <Snippet lang="ts" code={CODE} className="max-w-[520px]" />;
}
