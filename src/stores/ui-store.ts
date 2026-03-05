import { create } from "zustand";

interface UIState {
  showCheatsheet: boolean;
  showExport: boolean;
  showPresets: boolean;
  fontSize: number;

  toggleCheatsheet: () => void;
  toggleExport: () => void;
  togglePresets: () => void;
  setFontSize: (size: number) => void;
}

export const useUIStore = create<UIState>((set) => ({
  showCheatsheet: false,
  showExport: false,
  showPresets: false,
  fontSize: 14,

  toggleCheatsheet: () => set((s) => ({ showCheatsheet: !s.showCheatsheet })),
  toggleExport: () => set((s) => ({ showExport: !s.showExport })),
  togglePresets: () => set((s) => ({ showPresets: !s.showPresets })),
  setFontSize: (fontSize) => set({ fontSize }),
}));
