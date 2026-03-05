import { create } from "zustand";
import type { MatchResult, EngineResult } from "@/types/results";

interface PlaygroundState {
  pattern: string;
  flags: string;
  text: string;
  selectedMatchIndex: number;
  results: EngineResult;
  isRunning: boolean;

  setPattern: (pattern: string) => void;
  setFlags: (flags: string) => void;
  toggleFlag: (flag: string) => void;
  setText: (text: string) => void;
  setSelectedMatchIndex: (index: number) => void;
  setResults: (results: EngineResult) => void;
  setIsRunning: (running: boolean) => void;
  applyPreset: (pattern: string, flags: string, text: string) => void;
  clear: () => void;
}

const defaultResults: EngineResult = {
  matches: [],
  error: null,
  timedOut: false,
  executionTime: 0,
};

export const usePlaygroundStore = create<PlaygroundState>((set) => ({
  pattern: "",
  flags: "gd",
  text: "",
  selectedMatchIndex: -1,
  results: defaultResults,
  isRunning: false,

  setPattern: (pattern) => set({ pattern, selectedMatchIndex: -1 }),
  setFlags: (flags) => set({ flags, selectedMatchIndex: -1 }),
  toggleFlag: (flag) =>
    set((state) => ({
      flags: state.flags.includes(flag)
        ? state.flags.replace(flag, "")
        : state.flags + flag,
      selectedMatchIndex: -1,
    })),
  setText: (text) => set({ text, selectedMatchIndex: -1 }),
  setSelectedMatchIndex: (index) => set({ selectedMatchIndex: index }),
  setResults: (results) => set({ results }),
  setIsRunning: (isRunning) => set({ isRunning }),
  applyPreset: (pattern, flags, text) =>
    set({ pattern, flags: flags.includes("d") ? flags : flags + "d", text, selectedMatchIndex: -1, results: defaultResults }),
  clear: () =>
    set({ pattern: "", flags: "gd", text: "", selectedMatchIndex: -1, results: defaultResults }),
}));
