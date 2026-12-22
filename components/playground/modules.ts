/*
 * What code in the playground may import: everything a project gets from this registry, and the packages those files use.
 * Each one loads only when the code asks for it.
 */
const NAMED: Record<string, () => Promise<unknown>> = {
  react: () => import("react"),
  "react/jsx-runtime": () => import("react/jsx-runtime"),
  "lucide-react": () => import("lucide-react"),
  "date-fns": () => import("date-fns"),
  "radix-ui": () => import("radix-ui"),
  "@/lib/utils": () => import("@/lib/utils"),
  "@/lib/format": () => import("@/lib/format"),
  "@/lib/barcode": () => import("@/lib/barcode"),
  "@/lib/scan": () => import("@/lib/scan"),
  "@/lib/grid-nav": () => import("@/lib/grid-nav"),
  "@/lib/audio": () => import("@/lib/audio"),
  "@/lib/task-text": () => import("@/lib/task-text"),
  "@/hooks/use-media-query": () => import("@/hooks/use-media-query"),
  "@/hooks/use-copy": () => import("@/hooks/use-copy"),
  "@/hooks/use-dismissed": () => import("@/hooks/use-dismissed"),
  "@/hooks/use-autosave": () => import("@/hooks/use-autosave"),
  "@/hooks/use-recorder": () => import("@/hooks/use-recorder"),
  "@/components/blocks/shop-nav": () => import("@/components/blocks/shop-nav"),
  "@/components/blocks/workspace-nav": () => import("@/components/blocks/workspace-nav"),
};

export async function loadModule(path: string): Promise<unknown> {
  const missing = new Error(`Can’t find “${path}”. The playground has react, lucide-react, date-fns, radix-ui and everything in @/components/ui, @/lib and @/hooks.`);
  if (Object.hasOwn(NAMED, path)) return NAMED[path]!();
  const [, ui] = /^@\/components\/ui\/([\w-]+)$/.exec(path) ?? [];
  if (!ui) throw missing;
  try {
    return await import(`@/components/ui/${ui}.tsx`);
  } catch {
    throw missing;
  }
}
