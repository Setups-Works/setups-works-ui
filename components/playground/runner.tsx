"use client";

import { Component, useEffect, useState, type ComponentType, type ReactNode } from "react";
import { transform } from "sucrase";
import { compile } from "tailwindcss";
import type { FromFrame, ToFrame } from "@/components/playground/messages";
import { loadModule } from "@/components/playground/modules";

const tell = (message: FromFrame) => window.parent.postMessage(message, window.location.origin);
const words = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Turns the text of a module into its default export. */
async function build(code: string): Promise<ComponentType> {
  const js = transform(code, { transforms: ["typescript", "jsx", "imports"], jsxRuntime: "automatic", production: true }).code;
  const paths = new Set([...js.matchAll(/\brequire\(\s*['"]([^'"]+)['"]\s*\)/g)].map((m) => m[1]!));
  const loaded = new Map(await Promise.all([...paths].map(async (p) => [p, await loadModule(p)] as const)));
  const module = { exports: {} as { default?: unknown } };
  // This runs what the visitor typed, in their own browser. The editor never loads code from an address, only a sample by name.
  new Function("require", "module", "exports", js)((p: string) => loaded.get(p), module, module.exports);
  if (typeof module.exports.default !== "function") throw new Error("Export a component as the default: export default function Example() { … }");
  return module.exports.default as ComponentType;
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError = () => ({ failed: true });
  componentDidCatch(error: unknown) {
    tell({ type: "error", message: words(error) });
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Rendered({ children }: { children: ReactNode }) {
  useEffect(() => tell({ type: "ok" }), []);
  return children;
}

/**
 * The page inside the preview frame. It waits for code from the editor, compiles it and shows it. Tailwind runs here too:
 * the site’s own stylesheet only has the classes the site uses, and people type others.
 */
export function Runner({ css, sheets, known }: { css: string; sheets: Record<string, string>; known: string[] }) {
  const [shown, setShown] = useState<{ run: number; Demo: ComponentType; screen: boolean } | null>(null);
  useEffect(() => {
    let latest = 0;
    const style = document.head.appendChild(document.createElement("style"));
    const tailwind = compile(css, { loadStylesheet: async (id, base) => ({ path: id, base, content: sheets[id] ?? "" }) });

    const onMessage = async (e: MessageEvent<ToFrame>) => {
      if (e.origin !== window.location.origin || e.source !== window.parent || window.parent === window || e.data?.type !== "run") return;
      const run = ++latest;
      try {
        const [Demo, compiler] = await Promise.all([build(e.data.code), tailwind]);
        if (run !== latest) return; // newer code arrived while this was loading
        style.textContent = compiler.build([...known, ...e.data.code.split(/[\s"'`{}<>]+/)]);
        setShown({ run, Demo, screen: e.data.screen });
      } catch (error) {
        if (run === latest) tell({ type: "error", message: words(error) });
      }
    };
    window.addEventListener("message", onMessage);
    tell({ type: "ready" });
    return () => {
      window.removeEventListener("message", onMessage);
      style.remove();
    };
  }, [css, sheets, known]);

  if (!shown) return null;
  return (
    <Boundary key={shown.run}>
      <Rendered>
        {shown.screen ? (
          <shown.Demo />
        ) : (
          <div className="flex min-h-dvh items-center justify-center p-6">
            <shown.Demo />
          </div>
        )}
      </Rendered>
    </Boundary>
  );
}
