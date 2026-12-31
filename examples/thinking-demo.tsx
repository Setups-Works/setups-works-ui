import { Thinking } from "@/components/ui/thinking";

export default function ThinkingDemo() {
  return (
    <div className="flex flex-col gap-2">
      <Thinking />
      <Thinking>Researching. This can take a minute…</Thinking>
    </div>
  );
}
