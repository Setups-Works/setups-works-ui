"use client";

import { Boxes, LayoutDashboard, Receipt } from "lucide-react";
import { useEffect, useState } from "react";
import { AppShell, type NavGroup } from "@/components/ui/app-shell";
import { Avatar } from "@/components/ui/avatar";
import { PageHeader } from "@/components/ui/page-header";

const NAV: NavGroup[] = [
  { label: "Dashboard", icon: LayoutDashboard, items: [{ label: "Home", href: "#home", shortcut: "G H" }] },
  { label: "Sales", icon: Receipt, items: [{ label: "Bills", href: "#bills" }, { label: "Returns", href: "#returns" }] },
  { label: "Inventory", icon: Boxes, items: [{ label: "Medicines", href: "#medicines" }, { label: "Transfers", href: "#transfers", soon: true }] },
];

export default function AppShellDemo() {
  const [current, setCurrent] = useState("#home");
  useEffect(() => {
    const read = () => setCurrent(location.hash || "#home");
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const page = NAV.flatMap((g) => g.items).find((i) => i.href === current);
  return (
    <AppShell brand="Product" nav={NAV} current={current} actions={<Avatar name="Asha Raman" size="sm" />}>
      <PageHeader title={page?.label ?? "Home"} description="Your page goes here." />
    </AppShell>
  );
}
