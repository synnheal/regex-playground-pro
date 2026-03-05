"use client";

import { useTranslations } from "next-intl";
import { usePlaygroundStore } from "@/stores/playground-store";
import { cn } from "@/lib/utils/cn";
import { Tooltip } from "@/components/ui/tooltip";

const FLAGS = [
  { flag: "g", key: "flags.global" },
  { flag: "i", key: "flags.caseInsensitive" },
  { flag: "m", key: "flags.multiline" },
  { flag: "s", key: "flags.dotAll" },
  { flag: "u", key: "flags.unicode" },
  { flag: "y", key: "flags.sticky" },
] as const;

export function FlagToggle() {
  const t = useTranslations();
  const { flags, toggleFlag } = usePlaygroundStore();

  return (
    <div className="flex items-center gap-0.5">
      {FLAGS.map(({ flag, key }) => {
        const active = flags.includes(flag);
        return (
          <Tooltip key={flag} content={t(key)}>
            <button
              onClick={() => toggleFlag(flag)}
              className={cn(
                "w-7 h-7 rounded text-xs font-mono font-bold transition-colors cursor-pointer",
                active
                  ? "bg-[var(--primary)] text-[var(--primary-foreground)]"
                  : "bg-[var(--secondary)] text-[var(--muted-foreground)] hover:bg-[var(--accent)]"
              )}
            >
              {flag}
            </button>
          </Tooltip>
        );
      })}
    </div>
  );
}
