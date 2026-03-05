"use client";

import { useTranslations } from "next-intl";
import { usePlaygroundStore } from "@/stores/playground-store";
import { MatchList } from "./MatchList";
import { GroupViewer } from "./GroupViewer";
import { AlertTriangle, Clock, Loader2 } from "lucide-react";

export function ResultsPanel() {
  const t = useTranslations("results");
  const { results, isRunning, pattern, text } = usePlaygroundStore();

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[var(--foreground)]">
          {t("title")}
        </h2>
        {isRunning && (
          <Loader2 className="h-4 w-4 animate-spin text-[var(--primary)]" />
        )}
        {!isRunning && results.executionTime > 0 && (
          <span className="text-xs text-[var(--muted-foreground)] flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {results.executionTime.toFixed(1)}ms
          </span>
        )}
      </div>

      {results.timedOut && (
        <div className="rounded-md border border-[var(--destructive)] bg-[var(--destructive)]/10 p-3">
          <div className="flex items-center gap-2 text-[var(--destructive)] text-sm font-medium">
            <AlertTriangle className="h-4 w-4" />
            {t("timedOut")}
          </div>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">
            {t("timedOutHint")}
          </p>
        </div>
      )}

      {!results.error && !results.timedOut && results.matches.length === 0 && pattern && text && !isRunning && (
        <p className="text-sm text-[var(--muted-foreground)] italic">
          {t("noMatches")}
        </p>
      )}

      <MatchList />
      <GroupViewer />
    </div>
  );
}
