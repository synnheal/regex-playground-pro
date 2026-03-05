"use client";

import { useTranslations } from "next-intl";
import { usePlaygroundStore } from "@/stores/playground-store";
import { Badge } from "@/components/ui/badge";

export function GroupViewer() {
  const t = useTranslations("results");
  const { results, selectedMatchIndex } = usePlaygroundStore();

  if (selectedMatchIndex < 0 || selectedMatchIndex >= results.matches.length) {
    return null;
  }

  const match = results.matches[selectedMatchIndex];
  if (match.groups.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-[var(--foreground)] px-1">
        {t("groups")}
      </h3>
      <div className="rounded-md border border-[var(--border)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[var(--muted)]">
              <th className="text-left px-3 py-1.5 font-medium">#</th>
              <th className="text-left px-3 py-1.5 font-medium">Name</th>
              <th className="text-left px-3 py-1.5 font-medium">Value</th>
              <th className="text-left px-3 py-1.5 font-medium">Span</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-[var(--border)]">
              <td className="px-3 py-1.5 font-mono text-xs">0</td>
              <td className="px-3 py-1.5">
                <Badge variant="outline" className="text-xs">
                  {t("fullMatch")}
                </Badge>
              </td>
              <td className="px-3 py-1.5 font-mono text-xs">{match.text}</td>
              <td className="px-3 py-1.5 text-xs text-[var(--muted-foreground)]">
                {match.index}–{match.index + match.length}
              </td>
            </tr>
            {match.groups.map((group, i) => (
              <tr key={i} className="border-t border-[var(--border)]">
                <td className="px-3 py-1.5 font-mono text-xs">{i + 1}</td>
                <td className="px-3 py-1.5">
                  {group.name ? (
                    <Badge variant="default" className="text-xs">
                      {group.name}
                    </Badge>
                  ) : (
                    <span className="text-[var(--muted-foreground)] text-xs">—</span>
                  )}
                </td>
                <td className="px-3 py-1.5 font-mono text-xs">
                  {group.value || <span className="text-[var(--muted-foreground)]">∅</span>}
                </td>
                <td className="px-3 py-1.5 text-xs text-[var(--muted-foreground)]">
                  {group.start >= 0 ? `${group.start}–${group.end}` : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
