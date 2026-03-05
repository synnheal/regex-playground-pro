"use client";

import { useTranslations } from "next-intl";
import { Regex, BookOpen, Archive, Download, Keyboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { LanguageToggle } from "@/components/shared/LanguageToggle";
import { Tooltip } from "@/components/ui/tooltip";
import { useUIStore } from "@/stores/ui-store";

export function Header() {
  const t = useTranslations();
  const { toggleCheatsheet, togglePresets, toggleExport } = useUIStore();

  return (
    <header className="flex items-center justify-between border-b border-[var(--border)] px-4 py-2 bg-[var(--card)]">
      <div className="flex items-center gap-2">
        <Regex className="h-5 w-5 text-[var(--primary)]" />
        <h1 className="text-lg font-bold">{t("app.title")}</h1>
      </div>

      <div className="flex items-center gap-1">
        <Tooltip content={t("cheatsheet.title") + " (Ctrl+/)"}>
          <Button variant="ghost" size="icon" onClick={toggleCheatsheet}>
            <BookOpen className="h-4 w-4" />
          </Button>
        </Tooltip>

        <Tooltip content={t("presets.title")}>
          <Button variant="ghost" size="icon" onClick={togglePresets}>
            <Archive className="h-4 w-4" />
          </Button>
        </Tooltip>

        <Tooltip content={t("export.title")}>
          <Button variant="ghost" size="icon" onClick={toggleExport}>
            <Download className="h-4 w-4" />
          </Button>
        </Tooltip>

        <div className="w-px h-6 bg-[var(--border)] mx-1" />

        <LanguageToggle />
        <ThemeToggle />
      </div>
    </header>
  );
}
