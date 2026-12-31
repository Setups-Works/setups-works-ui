"use client";

import { Briefcase, CalendarDays, Mail, Table, Users } from "lucide-react";
import { useState } from "react";
import { ConnectorsMenu, type ConnectorService } from "@/components/ui/connectors-menu";
import { toast } from "@/components/ui/toast";

const SERVICES: ConnectorService[] = [
  {
    id: "office",
    label: "Office account",
    note: "One sign-in adds all three",
    icon: <Mail />,
    apps: [
      { id: "mail", label: "Mail", icon: <Mail />, connected: true },
      { id: "calendar", label: "Calendar", icon: <CalendarDays />, connected: true },
      { id: "sheets", label: "Sheets", icon: <Table />, connected: false },
    ],
  },
  { id: "sales", label: "Sales tools", note: "Add just what you use", icon: <Briefcase />, apps: [{ id: "contacts", label: "Contacts", icon: <Users />, connected: false }] },
];

export default function ConnectorsMenuDemo() {
  const [picked, setPicked] = useState(["mail"]);
  return <ConnectorsMenu services={SERVICES} picked={picked} onPickedChange={setPicked} onConnect={() => void toast("The sign-in opens here.")} manageHref="/view/settings" />;
}
