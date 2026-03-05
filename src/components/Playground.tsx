"use client";

import { useEffect, useCallback } from "react";
import { usePlaygroundStore } from "@/stores/playground-store";
import { useDebouncedValue } from "@/hooks/useDebouncedValue";
import { useRegexWorker } from "@/hooks/useRegexWorker";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";
import { RegexEditor } from "@/components/editor/RegexEditor";
import { TextEditor } from "@/components/editor/TextEditor";
import { ResultsPanel } from "@/components/results/ResultsPanel";
import { CheatsheetPanel } from "@/components/cheatsheet/CheatsheetPanel";
import { PresetPicker } from "@/components/presets/PresetPicker";
import { ExportSnippetDialog } from "@/components/export/ExportSnippetDialog";

export function Playground() {
  const { pattern, flags, text } = usePlaygroundStore();
  const { run } = useRegexWorker();

  const debouncedPattern = useDebouncedValue(pattern, 300);
  const debouncedText = useDebouncedValue(text, 300);

  // Auto-run on debounced changes
  useEffect(() => {
    run(debouncedPattern, flags, debouncedText);
  }, [debouncedPattern, flags, debouncedText, run]);

  // Immediate run for Ctrl+Enter
  const immediateRun = useCallback(() => {
    run(pattern, flags, text);
  }, [pattern, flags, text, run]);

  useKeyboardShortcuts(immediateRun);

  return (
    <div className="flex flex-1 overflow-hidden">
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Regex pattern bar */}
        <div className="px-4 py-3 border-b border-[var(--border)] bg-[var(--card)]">
          <RegexEditor />
        </div>

        {/* Main content: text editor + results */}
        <div className="flex flex-1 overflow-hidden">
          {/* Text editor */}
          <div className="flex-1 min-w-0 overflow-hidden">
            <TextEditor />
          </div>

          {/* Results panel */}
          <div className="w-80 border-l border-[var(--border)] bg-[var(--card)] overflow-y-auto p-4 shrink-0">
            <ResultsPanel />
          </div>
        </div>
      </div>

      {/* Side panels */}
      <CheatsheetPanel />
      <PresetPicker />

      {/* Modal */}
      <ExportSnippetDialog />
    </div>
  );
}
