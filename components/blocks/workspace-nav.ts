import { CheckSquare, Home, NotebookPen, Settings2 } from "lucide-react";
import type { NavGroup } from "@/components/ui/app-shell";

/** The sample menu the Workspace blocks share. Replace it with your own. */
export const workspaceNav: NavGroup[] = [
  { label: "Workspace", icon: Home, items: [{ label: "Home", href: "/view/workspace-home" }, { label: "Assistant", href: "/view/assistant" }, { label: "Widgets", href: "/view/widgets-board" }, { label: "Health", href: "/view/health" }] },
  { label: "Plan", icon: CheckSquare, items: [{ label: "Tasks", href: "/view/task-planner" }, { label: "Automations", href: "/view/automations" }] },
  { label: "Write", icon: NotebookPen, items: [{ label: "Notes", href: "/view/note-editor" }, { label: "Journal", href: "/view/journal" }, { label: "Library", href: "/view/library" }] },
  { label: "Account", icon: Settings2, items: [{ label: "Settings", href: "/view/settings" }] },
];
