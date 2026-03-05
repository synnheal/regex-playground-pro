"use client";

import { useTranslations } from "next-intl";
import { usePlaygroundStore } from "@/stores/playground-store";
import { FlagToggle } from "./FlagToggle";
import { AlertCircle } from "lucide-react";

export function RegexEditor() {
  const t = useTranslations();
  const { pattern, setPattern, results } = usePlaygroundStore();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="text-[var(--muted-foreground)] text-lg font-mono">/</span>
        <input
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder={t("editor.patternPlaceholder")}
          className="flex-1 bg-transparent border border-[var(--input)] rounded-md px-3 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          spellCheck={false}
          autoComplete="off"
        />
        <span className="text-[var(--muted-foreground)] text-lg font-mono">/</span>
        <FlagToggle />
      </div>
      {results.error && (
        <div className="flex items-center gap-2 text-[var(--destructive)] text-sm px-1">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span className="font-mono">{results.error}</span>
        </div>
      )}
    </div>
  );
}
