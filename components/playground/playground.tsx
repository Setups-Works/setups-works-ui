"use client";

import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FromFrame, ToFrame } from "@/components/playground/messages";
import { CopyButton } from "@/components/site/copy-button";
import { Button } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Segmented } from "@/components/ui/choice";
import { Combobox } from "@/components/ui/combobox";
import { Field } from "@/components/ui/field";
import { Skeleton } from "@/components/ui/skeleton";
import type { Sample } from "@/lib/samples";
import { cn } from "@/lib/utils";

const Editor = dynamic(() => import("@/components/playground/editor"), { ssr: false, loading: () => <Skeleton className="h-full w-full" /> });

const DRAFT = "playground:draft"; // what was typed last, on this device
const RUNNING = "playground:running"; // set while code runs; still there on the next visit if that code froze the page
const WIDTHS = { full: "100%", tablet: "768px", phone: "375px" };
type Draft = { sample: string; code: string };

const store = {
  get: (key: string) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key: string, value: string | null) => {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {
      // storage is blocked: the draft lasts until the page closes
    }
  },
};
function savedDraft(): Draft | null {
  try {
    const d = JSON.parse(store.get(DRAFT) ?? "null") as Partial<Draft> | null;
    return typeof d?.sample === "string" && typeof d.code === "string" ? { sample: d.sample, code: d.code } : null;
  } catch {
    return null;
  }
}

export function Playground({ samples }: { samples: Sample[] }) {
  const asked = useSearchParams().get("example");
  const [sample, setSample] = useState<string>();
  const [start, setStart] = useState<string | null>(null); // what the editor opens with
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [held, setHeld] = useState(false);
  const [width, setWidth] = useState<keyof typeof WIDTHS>("full");
  const [view, setView] = useState("code"); // phones show one side at a time
  const frame = useRef<HTMLIFrameElement>(null);
  const request = useRef(0);

  const open = useCallback(async (name: string) => {
    const mine = ++request.current;
    setSample(name);
    try {
      const res = await fetch(`/source/${name}.tsx`);
      if (!res.ok) throw new Error();
      const text = await res.text();
      if (mine !== request.current) return;
      setStart(text);
      setCode(text);
      store.set(DRAFT, null);
    } catch {
      if (mine === request.current) setError("Couldn’t load that example. Check your connection and pick it again.");
    }
  }, []);

  // An example in the address wins, then the draft from last time, then a first example.
  useEffect(() => {
    const draft = savedDraft();
    setHeld(store.get(RUNNING) !== null);
    if (draft && (!asked || asked === draft.sample)) {
      setSample(draft.sample);
      setStart(draft.code);
      setCode(draft.code);
    } else {
      void open(asked && samples.some((s) => s.name === asked) ? asked : "quick-add-demo");
    }
  }, [asked, open, samples]);

  useEffect(() => {
    const onMessage = (e: MessageEvent<FromFrame>) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      if (e.data.type === "ready") return setReady(true);
      store.set(RUNNING, null);
      setError(e.data.type === "error" ? e.data.message : null);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const screen = samples.find((s) => s.name === sample)?.screen ?? false;
  useEffect(() => {
    if (!ready || held || !code) return;
    const timer = setTimeout(() => {
      store.set(RUNNING, "1");
      frame.current?.contentWindow?.postMessage({ type: "run", code, screen } satisfies ToFrame, window.location.origin);
    }, 350);
    return () => clearTimeout(timer);
  }, [code, screen, ready, held]);

  const edited = start !== null && code !== start;
  return (
    <div className="flex h-[calc(100dvh-57px)] min-h-[480px] flex-col">
      <div className="flex flex-wrap items-end gap-x-4 gap-y-3 border-b border-line px-4 py-3 sm:px-6">
        <h1 className="sr-only">Playground</h1>
        <Field label="Start from" className="w-full sm:w-[280px]">
          <Combobox
            value={sample}
            options={samples.map((s) => ({ value: s.name, label: s.title }))}
            onValueChange={(name) => {
              setHeld(false);
              void open(name);
            }}
          />
        </Field>
        <Button variant="ghost" className="h-9" disabled={!sample} onClick={() => sample && void open(sample)}>
          Reset
        </Button>
        <Segmented
          aria-label="Show"
          className="md:hidden"
          value={view}
          onValueChange={setView}
          options={[
            { value: "code", label: "Code" },
            { value: "preview", label: "Preview" },
          ]}
        />
        <Segmented
          aria-label="Preview width"
          className="ml-auto max-md:hidden"
          value={width}
          onValueChange={(v) => setWidth(v as keyof typeof WIDTHS)}
          options={[
            { value: "full", label: "Full" },
            { value: "tablet", label: "Tablet" },
            { value: "phone", label: "Phone" },
          ]}
        />
        <CopyButton text={code} />
      </div>
      <div className="grid min-h-0 flex-1 md:grid-cols-2">
        <section aria-label="Code" className={cn("min-h-0 min-w-0 border-line md:border-r", view !== "code" && "max-md:hidden")}>
          {start !== null && (
            <Editor
              start={start}
              onChange={(text) => {
                setCode(text);
                setHeld(false);
                if (sample) store.set(DRAFT, JSON.stringify({ sample, code: text } satisfies Draft));
              }}
            />
          )}
        </section>
        <section aria-label="Preview" className={cn("flex min-h-0 min-w-0 flex-col bg-side", view !== "preview" && "max-md:hidden")}>
          {(error || held) && (
            <div className="p-3 pb-0">
              {held ? (
                <Callout
                  tone="warning"
                  title="The last run didn’t finish"
                  action={
                    <Button size="sm" variant="outline" onClick={() => setHeld(false)}>
                      Run it
                    </Button>
                  }
                >
                  Check the code for a loop that never ends.
                </Callout>
              ) : (
                <Callout tone="critical" title={edited ? "This code has a problem" : undefined}>
                  <span className="font-mono text-[12.5px] whitespace-pre-wrap">{error}</span>
                </Callout>
              )}
            </div>
          )}
          <div className="min-h-0 flex-1 overflow-auto p-3">
            <iframe ref={frame} src="/playground-frame" title="Preview" style={{ width: WIDTHS[width] }} className="mx-auto block h-full rounded-card bg-paper shadow-[0_0_0_1px_var(--line)] max-md:w-full!" />
          </div>
        </section>
      </div>
    </div>
  );
}
