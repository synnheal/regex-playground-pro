"use client";

import { useEffect, useRef, useMemo } from "react";
import { useTranslations } from "next-intl";
import { EditorView, Decoration, type DecorationSet, ViewPlugin, type ViewUpdate } from "@codemirror/view";
import { EditorState, StateField, StateEffect } from "@codemirror/state";
import { usePlaygroundStore } from "@/stores/playground-store";
import { matchesToRanges } from "@/lib/regex/highlight";
import { useTheme } from "next-themes";

// State effect to set decorations from outside
const setHighlights = StateEffect.define<DecorationSet>();
const setSelectedIdx = StateEffect.define<number>();

// Decoration marks
const matchMark = Decoration.mark({ class: "cm-match-highlight" });
const selectedMark = Decoration.mark({ class: "cm-match-selected" });

// State field for highlights
const highlightField = StateField.define<{ decorations: DecorationSet; selectedIndex: number }>({
  create() {
    return { decorations: Decoration.none, selectedIndex: -1 };
  },
  update(value, tr) {
    let deco = value.decorations;
    let sel = value.selectedIndex;
    for (const e of tr.effects) {
      if (e.is(setHighlights)) deco = e.value;
      if (e.is(setSelectedIdx)) sel = e.value;
    }
    return { decorations: deco, selectedIndex: sel };
  },
  provide(f) {
    return EditorView.decorations.from(f, (val) => val.decorations);
  },
});

export function TextEditor() {
  const t = useTranslations("editor");
  const containerRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const { text, setText, results, selectedMatchIndex, setSelectedMatchIndex } =
    usePlaygroundStore();
  const { resolvedTheme } = useTheme();

  // Initialize CodeMirror
  useEffect(() => {
    if (!containerRef.current) return;

    const view = new EditorView({
      state: EditorState.create({
        doc: text,
        extensions: [
          highlightField,
          EditorView.updateListener.of((update: ViewUpdate) => {
            if (update.docChanged) {
              setText(update.state.doc.toString());
            }
          }),
          EditorView.theme({
            "&": {
              height: "100%",
              fontSize: "14px",
            },
            ".cm-content": {
              fontFamily: "ui-monospace, monospace",
              padding: "8px 0",
            },
            ".cm-scroller": {
              overflow: "auto",
            },
            "&.cm-focused": {
              outline: "none",
            },
            ".cm-line": {
              padding: "0 8px",
            },
          }),
          EditorView.baseTheme({
            "&.cm-editor": {
              backgroundColor: "var(--card)",
              color: "var(--foreground)",
            },
            ".cm-cursor": {
              borderLeftColor: "var(--foreground)",
            },
            ".cm-selectionBackground": {
              backgroundColor: "var(--accent) !important",
            },
            ".cm-gutters": {
              backgroundColor: "var(--card)",
              color: "var(--muted-foreground)",
              borderRight: "1px solid var(--border)",
            },
          }),
          EditorView.lineWrapping,
          EditorState.tabSize.of(2),
          EditorView.contentAttributes.of({ "aria-label": t("textPlaceholder") }),
        ],
      }),
      parent: containerRef.current,
    });

    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync text from store to editor (only if external change)
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const currentDoc = view.state.doc.toString();
    if (currentDoc !== text) {
      view.dispatch({
        changes: { from: 0, to: currentDoc.length, insert: text },
      });
    }
  }, [text]);

  // Update match highlights
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;

    const ranges = matchesToRanges(results.matches);
    const docLength = view.state.doc.length;
    const decorations: ReturnType<typeof Decoration.mark>[] = [];

    const builder: Array<{ from: number; to: number; value: typeof matchMark }> = [];

    for (const range of ranges) {
      if (range.from >= 0 && range.to <= docLength && range.from < range.to) {
        const mark =
          range.matchIndex === selectedMatchIndex ? selectedMark : matchMark;
        builder.push({ from: range.from, to: range.to, value: mark });
      }
    }

    // Sort by from position (required by CodeMirror)
    builder.sort((a, b) => a.from - b.from || a.to - b.to);

    const decoSet = Decoration.set(
      builder.map((b) => b.value.range(b.from, b.to))
    );

    view.dispatch({
      effects: [setHighlights.of(decoSet), setSelectedIdx.of(selectedMatchIndex)],
    });
  }, [results.matches, selectedMatchIndex]);

  // Scroll to selected match
  useEffect(() => {
    const view = viewRef.current;
    if (!view || selectedMatchIndex < 0 || selectedMatchIndex >= results.matches.length) return;

    const match = results.matches[selectedMatchIndex];
    const from = match.index;
    const to = match.index + match.length;

    view.dispatch({
      effects: EditorView.scrollIntoView(from, { y: "center" }),
    });
  }, [selectedMatchIndex, results.matches]);

  return (
    <div className="relative h-full min-h-[200px] border border-[var(--border)] rounded-md overflow-hidden bg-[var(--card)]">
      {!text && (
        <div className="absolute top-2 left-3 text-[var(--muted-foreground)] text-sm font-mono pointer-events-none z-10">
          {t("textPlaceholder")}
        </div>
      )}
      <div ref={containerRef} className="h-full" />
    </div>
  );
}
