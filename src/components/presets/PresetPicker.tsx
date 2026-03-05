"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { useUIStore } from "@/stores/ui-store";
import { usePlaygroundStore } from "@/stores/playground-store";
import { usePresetsStore } from "@/stores/presets-store";
import { builtinPresets } from "@/lib/regex/presets";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X, Trash2, Save } from "lucide-react";

export function PresetPicker() {
  const t = useTranslations("presets");
  const { showPresets, togglePresets } = useUIStore();
  const { applyPreset, pattern, flags, text } = usePlaygroundStore();
  const { userPresets, loadUserPresets, saveUserPreset, deleteUserPreset } =
    usePresetsStore();
  const [saveName, setSaveName] = useState("");
  const [showSave, setShowSave] = useState(false);

  useEffect(() => {
    loadUserPresets();
  }, [loadUserPresets]);

  if (!showPresets) return null;

  const handleSave = () => {
    if (!saveName.trim() || !pattern) return;
    saveUserPreset({
      name: saveName.trim(),
      description: "",
      pattern,
      flags,
      sampleText: text,
      category: "extraction",
    });
    setSaveName("");
    setShowSave(false);
  };

  return (
    <div className="border-l border-[var(--border)] bg-[var(--card)] w-80 flex flex-col shrink-0 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
        <h2 className="font-semibold text-sm">{t("title")}</h2>
        <Button variant="ghost" size="icon" onClick={togglePresets} className="h-7 w-7">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="overflow-y-auto flex-1 p-3">
        <div className="flex flex-col gap-2 mb-4">
          {builtinPresets.map((preset) => (
            <button
              key={preset.id}
              onClick={() => applyPreset(preset.pattern, preset.flags, preset.sampleText)}
              className="text-left rounded-md border border-[var(--border)] p-3 hover:bg-[var(--accent)] transition-colors cursor-pointer"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{t(preset.nameKey.split(".")[1] as "email")}</span>
                <Badge variant="outline" className="text-[10px]">{preset.category}</Badge>
              </div>
              <p className="text-xs text-[var(--muted-foreground)]">
                {t(preset.descriptionKey.split(".")[1] as "emailDesc")}
              </p>
              <code className="text-xs font-mono text-[var(--primary)] mt-1 block truncate">
                /{preset.pattern}/{preset.flags}
              </code>
            </button>
          ))}
        </div>

        {userPresets.length > 0 && (
          <div className="mb-4">
            <h3 className="text-xs font-semibold uppercase text-[var(--muted-foreground)] mb-2 tracking-wider">
              {t("userPresets")}
            </h3>
            <div className="flex flex-col gap-2">
              {userPresets.map((preset) => (
                <div
                  key={preset.id}
                  className="rounded-md border border-[var(--border)] p-3 hover:bg-[var(--accent)] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <button
                      className="text-left flex-1 cursor-pointer"
                      onClick={() => applyPreset(preset.pattern, preset.flags, preset.sampleText)}
                    >
                      <span className="text-sm font-medium">{preset.name}</span>
                      <code className="text-xs font-mono text-[var(--primary)] mt-1 block truncate">
                        /{preset.pattern}/{preset.flags}
                      </code>
                    </button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 shrink-0"
                      onClick={() => deleteUserPreset(preset.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {showSave ? (
          <div className="flex gap-2">
            <input
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              placeholder={t("presetName")}
              className="flex-1 bg-transparent border border-[var(--input)] rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
              onKeyDown={(e) => e.key === "Enter" && handleSave()}
              autoFocus
            />
            <Button size="sm" onClick={handleSave} disabled={!saveName.trim() || !pattern}>
              {t("save")}
            </Button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => setShowSave(true)}
            disabled={!pattern}
          >
            <Save className="h-3 w-3 mr-1" />
            {t("savePreset")}
          </Button>
        )}
      </div>
    </div>
  );
}
