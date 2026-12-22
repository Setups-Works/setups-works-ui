import type { MetadataRoute } from "next";
import { docsNav, mainNav } from "@/content/nav";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = new Set(["", ...[...mainNav, ...docsNav.flatMap((s) => s.items)].map((p) => p.href)]);
  return [...pages].map((href) => ({ url: `${siteUrl}${href}` }));
}
