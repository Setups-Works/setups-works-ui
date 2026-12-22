import { Accordion } from "@/components/ui/accordion";

export default function AccordionDemo() {
  return (
    <Accordion
      className="w-full max-w-[520px]"
      defaultOpen={["export"]}
      items={[
        { id: "export", title: "Can I take my data out?", content: "Yes. Settings has an export that gives you every note, task and journal entry in one file." },
        { id: "offline", title: "Does it work offline?", content: "Reading does. Changes you make are sent when the connection is back." },
        { id: "delete", title: "What happens when I delete a note?", content: "It moves to Trash and stays there for 30 days. After that it is gone." },
      ]}
    />
  );
}
