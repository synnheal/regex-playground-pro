"use client";

import { useEffect } from "react";
import { useUIStore } from "@/stores/ui-store";
import { usePlaygroundStore } from "@/stores/playground-store";

export function useKeyboardShortcuts(onRun: () => void) {
  const toggleCheatsheet = useUIStore((s) => s.toggleCheatsheet);
  const { selectedMatchIndex, setSelectedMatchIndex, results } =
    usePlaygroundStore();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Ctrl+Enter: Run
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        onRun();
        return;
      }

      // Ctrl+/: Toggle cheatsheet
      if (e.ctrlKey && e.key === "/") {
        e.preventDefault();
        toggleCheatsheet();
        return;
      }

      // Alt+N: Next match
      if (e.altKey && e.key === "n") {
        e.preventDefault();
        const count = results.matches.length;
        if (count > 0) {
          setSelectedMatchIndex((selectedMatchIndex + 1) % count);
        }
        return;
      }

      // Alt+P: Previous match
      if (e.altKey && e.key === "p") {
        e.preventDefault();
        const count = results.matches.length;
        if (count > 0) {
          setSelectedMatchIndex(
            selectedMatchIndex <= 0 ? count - 1 : selectedMatchIndex - 1
          );
        }
        return;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onRun, toggleCheatsheet, selectedMatchIndex, setSelectedMatchIndex, results.matches.length]);
}
