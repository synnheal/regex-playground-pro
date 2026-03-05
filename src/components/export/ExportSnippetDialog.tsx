"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useUIStore } from "@/stores/ui-store";
import { usePlaygroundStore } from "@/stores/playground-store";
import { generateSnippet } from "@/lib/export/snippets";
import type { ExportLanguage } from "@/types/export";
import { Button } from "@/components/ui/button";
import { X, Copy, Download, Check } from "lucide-react";

const LANGUAGES: { value: ExportLanguage; label: string }[] = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "go", label: "Go" },
];

export function ExportSnippetDialog() {
  const t = useTranslations("export");
  const { showExport, toggleExport } = useUIStore();
  const { pattern, flags, text } = usePlaygroundStore();
  const [language, setLanguage] = useState<ExportLanguage>("javascript");
  const [copied, setCopied] = useState(false);

  if (!showExport) return null;

  const snippet = generateSnippet(language, pattern, flags, text);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([snippet.code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `regex-snippet.${snippet.extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onClick={toggleExport}>
      <div
        className="bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-lg w-full max-w-2xl mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
          <h2 className="font-semibold">{t("title")}</h2>
          <Button variant="ghost" size="icon" onClick={toggleExport} className="h-7 w-7">
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-sm text-[var(--muted-foreground)]">{t("language")}:</span>
            <div className="flex gap-1">
              {LANGUAGES.map((lang) => (
                <Button
                  key={lang.value}
                  variant={language === lang.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setLanguage(lang.value)}
                >
                  {lang.label}
                </Button>
              ))}
            </div>
          </div>

          <pre className="bg-[var(--muted)] rounded-md p-4 overflow-x-auto text-sm font-mono leading-relaxed max-h-[400px] overflow-y-auto">
            <code>{snippet.code}</code>
          </pre>

          <div className="flex items-center justify-end gap-2 mt-4">
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4 mr-1" />
              {t("download")}
            </Button>
            <Button size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="h-4 w-4 mr-1" />
                  {t("copied")}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 mr-1" />
                  {t("copy")}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
