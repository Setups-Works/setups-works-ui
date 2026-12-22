import { BarChart3, Boxes, LayoutDashboard, Receipt, ShoppingCart } from "lucide-react";
import type { NavGroup } from "@/components/ui/app-shell";

/** The sample menu the Operations blocks share. Replace it with your own. */
export const shopNav: NavGroup[] = [
  { label: "Dashboard", icon: LayoutDashboard, items: [{ label: "Home", href: "/view/operations-home", shortcut: "G H" }, { label: "Sales", href: "/view/sales-dashboard" }] },
  { label: "Sales", icon: Receipt, items: [{ label: "Counter", href: "/view/pos-counter", shortcut: "G P" }, { label: "Returns", href: "#returns", soon: true }] },
  { label: "Purchase", icon: ShoppingCart, items: [{ label: "Purchase entry", href: "/view/purchase-entry", shortcut: "N P" }] },
  { label: "Inventory", icon: Boxes, items: [{ label: "Medicines", href: "/view/medicine-list", shortcut: "G M" }] },
  { label: "Reports", icon: BarChart3, items: [{ label: "Sales register", href: "/view/sales-report", shortcut: "G R" }] },
];
