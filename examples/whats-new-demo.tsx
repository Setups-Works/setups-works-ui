"use client";

import { ActivityRings } from "@/components/ui/activity-rings";
import { WhatsNew } from "@/components/ui/whats-new";
import { WidgetCard } from "@/components/ui/widget-card";

export default function WhatsNewDemo() {
  return (
    <WhatsNew
      id="demo"
      className="max-w-[720px]"
      allHref="#changes"
      slides={[
        {
          title: "Make your own widgets",
          body: "Say what you want to keep an eye on, and it stays on your home screen.",
          art: <WidgetCard title="Today" tint="green" blocks={[{ id: "a", lines: [{ id: "1", title: "Send the invoice", done: true }, { id: "2", title: "Book train tickets", done: false }] }]} />,
          action: { label: "Make a widget", href: "/view/widgets-board" },
        },
        {
          title: "Your week in rings",
          body: "Steps and sleep fill a ring each, every day of the week.",
          art: <ActivityRings size={150} rings={[{ label: "Steps", value: 74, tint: "green" }, { label: "Sleep", value: 86, tint: "violet" }]} />,
          action: { label: "Open Health", href: "/view/health" },
        },
      ]}
    />
  );
}
