"use client";

import { useTranslations } from "next-intl";
import { useUIStore } from "@/stores/ui-store";
import { usePlaygroundStore } from "@/stores/playground-store";
import { Button } from "@/components/ui/button";
import { X, Plus } from "lucide-react";

interface CheatItem {
  token: string;
  description: string;
  example: string;
}

const sections: Record<string, CheatItem[]> = {
  anchors: [
    { token: "^", description: "Start of string/line", example: "^Hello" },
    { token: "$", description: "End of string/line", example: "world$" },
    { token: "\\b", description: "Word boundary", example: "\\bword\\b" },
    { token: "\\B", description: "Non-word boundary", example: "\\Bword\\B" },
  ],
  charClasses: [
    { token: ".", description: "Any character (except newline)", example: "h.t" },
    { token: "\\d", description: "Digit [0-9]", example: "\\d{3}" },
    { token: "\\D", description: "Non-digit", example: "\\D+" },
    { token: "\\w", description: "Word char [a-zA-Z0-9_]", example: "\\w+" },
    { token: "\\W", description: "Non-word char", example: "\\W+" },
    { token: "\\s", description: "Whitespace", example: "\\s+" },
    { token: "\\S", description: "Non-whitespace", example: "\\S+" },
    { token: "[abc]", description: "Character set", example: "[aeiou]" },
    { token: "[^abc]", description: "Negated set", example: "[^0-9]" },
    { token: "[a-z]", description: "Range", example: "[a-zA-Z]" },
  ],
  quantifiers: [
    { token: "*", description: "0 or more", example: "\\d*" },
    { token: "+", description: "1 or more", example: "\\d+" },
    { token: "?", description: "0 or 1", example: "colou?r" },
    { token: "{n}", description: "Exactly n", example: "\\d{4}" },
    { token: "{n,}", description: "n or more", example: "\\w{3,}" },
    { token: "{n,m}", description: "Between n and m", example: "\\d{2,4}" },
    { token: "*?", description: "0+ (lazy)", example: ".*?" },
    { token: "+?", description: "1+ (lazy)", example: ".+?" },
  ],
  groupsSection: [
    { token: "(abc)", description: "Capture group", example: "(\\d+)" },
    { token: "(?<name>)", description: "Named group", example: "(?<year>\\d{4})" },
    { token: "(?:abc)", description: "Non-capturing group", example: "(?:ab|cd)" },
    { token: "\\1", description: "Backreference", example: "(\\w)\\1" },
    { token: "a|b", description: "Alternation", example: "cat|dog" },
  ],
  lookarounds: [
    { token: "(?=abc)", description: "Positive lookahead", example: "\\d(?=px)" },
    { token: "(?!abc)", description: "Negative lookahead", example: "\\d(?!%)" },
    { token: "(?<=abc)", description: "Positive lookbehind", example: "(?<=\\$)\\d+" },
    { token: "(?<!abc)", description: "Negative lookbehind", example: "(?<!\\d)\\w+" },
  ],
};

export function CheatsheetPanel() {
  const t = useTranslations("cheatsheet");
  const { showCheatsheet, toggleCheatsheet } = useUIStore();
  const { pattern, setPattern } = usePlaygroundStore();

  if (!showCheatsheet) return null;

  const insertToken = (token: string) => {
    setPattern(pattern + token);
  };

  return (
    <div className="border-l border-[var(--border)] bg-[var(--card)] w-80 flex flex-col shrink-0 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
        <h2 className="font-semibold text-sm">{t("title")}</h2>
        <Button variant="ghost" size="icon" onClick={toggleCheatsheet} className="h-7 w-7">
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="overflow-y-auto flex-1 p-3">
        {Object.entries(sections).map(([key, items]) => (
          <div key={key} className="mb-4">
            <h3 className="text-xs font-semibold uppercase text-[var(--muted-foreground)] mb-2 tracking-wider">
              {t(key as keyof typeof sections)}
            </h3>
            <div className="flex flex-col gap-1">
              {items.map((item) => (
                <div
                  key={item.token}
                  className="group flex items-center gap-2 rounded-md px-2 py-1.5 hover:bg-[var(--accent)] transition-colors"
                >
                  <code className="text-xs font-mono font-bold bg-[var(--secondary)] px-1.5 py-0.5 rounded min-w-[60px] text-center">
                    {item.token}
                  </code>
                  <span className="text-xs text-[var(--muted-foreground)] flex-1">
                    {item.description}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={() => insertToken(item.token)}
                    title={t("insert")}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
