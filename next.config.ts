import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // This app sits inside the company site's repository, which has its own lockfile. Pin the root to this folder.
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
  // Any docs page an agent may want is also Markdown: put .md after its address.
  rewrites: async () => [
    { source: "/docs/agents.md", destination: "/md/guide" },
    { source: "/docs/components/:slug.md", destination: "/md/component-:slug" },
    { source: "/blocks/:slug.md", destination: "/md/block-:slug" },
  ],
};

export default nextConfig;
