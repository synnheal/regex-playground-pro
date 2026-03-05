"use client";

import { useTranslations } from "next-intl";
import { usePlaygroundStore } from "@/stores/playground-store";
import { cn } from "@/lib/utils/cn";
import { Badge } from "@/components/ui/badge";

export function MatchList() {
  const t = useTranslations("results");
  const { results, selectedMatchIndex, setSelectedMatchIndex } =
    usePlaygroundStore();

  if (results.matches.length === 0) return null;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between px-1 mb-1">
        <h3 className="text-sm font-semibold text-[var(--foreground)]">
          {t("matches")}
        </h3>
        <Badge variant="secondary">
          {results.matches.length}
        </Badge>
      </div>
      <div className="flex flex-col gap-1 max-h-[300px] overflow-y-auto">
        {results.matches.map((match, i) => (
          <button
            key={`${match.index}-${i}`}
            onClick={() => setSelectedMatchIndex(i)}
            className={cn(
              "text-left px-3 py-2 rounded-md text-sm font-mono transition-colors cursor-pointer",
              i === selectedMatchIndex
                ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                : "bg-[var(--secondary)] hover:bg-[var(--accent)]"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate">&ldquo;{match.text}&rdquo;</span>
              <span className="text-xs opacity-70 shrink-0">
                @{match.index}
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
