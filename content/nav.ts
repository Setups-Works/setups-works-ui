import { groups } from "@/content/components";

export const guides = [
  { href: "/docs", title: "Introduction" },
  { href: "/docs/installation", title: "Installation" },
  { href: "/docs/theming", title: "Theming" },
  { href: "/docs/typography", title: "Typography" },
  { href: "/docs/layout", title: "Layout" },
  { href: "/docs/writing", title: "Writing and formats" },
  { href: "/docs/keyboard", title: "Keyboard" },
  { href: "/docs/agents", title: "AI agents" },
];

export const docsNav = [
  { title: "Get started", items: guides },
  { title: "Components", items: [{ href: "/docs/components", title: "All components" }] },
  ...groups.map((g) => ({ title: g.title, items: g.items.map((c) => ({ href: `/docs/components/${c.slug}`, title: c.title })) })),
];

export const mainNav = [
  { href: "/docs", title: "Docs" },
  { href: "/docs/components", title: "Components" },
  { href: "/blocks", title: "Blocks" },
  { href: "/playground", title: "Playground" },
  { href: "/colors", title: "Colors" },
];
