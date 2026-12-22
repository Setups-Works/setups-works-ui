"use client";

import { indentWithTab } from "@codemirror/commands";
import { javascript } from "@codemirror/lang-javascript";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import { useEffect, useRef } from "react";

const look = EditorView.theme({
  "&": { height: "100%", fontSize: "12.5px", color: "var(--ink)", backgroundColor: "var(--side)" },
  "&.cm-focused": { outline: "none" },
  ".cm-scroller": { fontFamily: "var(--font-geist-mono), ui-monospace, monospace", lineHeight: "1.65" }, // design-ok: CodeMirror takes its font as a style
  ".cm-content": { caretColor: "var(--ink)", padding: "12px 0" },
  ".cm-cursor": { borderLeftColor: "var(--ink)" },
  ".cm-gutters": { backgroundColor: "var(--side)", color: "var(--ink-3)", border: "none" },
  ".cm-activeLine, .cm-activeLineGutter": { backgroundColor: "var(--hover)" },
  ".cm-selectionBackground, &.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": { backgroundColor: "color-mix(in srgb, var(--data) 24%, transparent)" },
  ".cm-tooltip, .cm-panels": { backgroundColor: "var(--raised)", color: "var(--ink)", border: "none", boxShadow: "var(--shadow-pop)" },
  ".cm-tooltip-autocomplete ul li[aria-selected]": { backgroundColor: "var(--hover)", color: "var(--ink)" },
});
const colours = HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.modifier], color: "var(--abf-key)" },
  { tag: [t.string, t.special(t.string)], color: "var(--abf-string)" },
  { tag: [t.number, t.bool, t.null], color: "var(--abf-number)" },
  { tag: [t.tagName, t.typeName, t.className], color: "var(--abf-type)" },
  { tag: t.comment, color: "var(--ink-3)" },
]);

/** A small TSX editor. Tab indents; Esc and then Tab leaves it. */
export default function Editor({ start, onChange }: { start: string; onChange: (code: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const change = useRef(onChange);
  useEffect(() => {
    change.current = onChange;
  });
  useEffect(() => {
    const view = new EditorView({
      parent: box.current!,
      state: EditorState.create({
        doc: start,
        extensions: [
          basicSetup,
          keymap.of([indentWithTab]),
          javascript({ jsx: true, typescript: true }),
          look,
          syntaxHighlighting(colours),
          EditorView.contentAttributes.of({ "aria-label": "Code. Press Escape and then Tab to leave the editor." }),
          EditorView.updateListener.of((u) => {
            if (u.docChanged) change.current(u.state.doc.toString());
          }),
        ],
      }),
    });
    return () => view.destroy();
  }, [start]);
  return <div ref={box} className="code-colours h-full min-h-0 overflow-hidden" />;
}
