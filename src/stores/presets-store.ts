import { create } from "zustand";
import type { UserPreset } from "@/types/presets";
import { getStorageItem, setStorageItem } from "@/lib/utils/storage";

const STORAGE_KEY = "regex-playground-user-presets";

interface PresetsState {
  userPresets: UserPreset[];
  loadUserPresets: () => void;
  saveUserPreset: (preset: Omit<UserPreset, "id" | "isBuiltin">) => void;
  deleteUserPreset: (id: string) => void;
}

export const usePresetsStore = create<PresetsState>((set, get) => ({
  userPresets: [],

  loadUserPresets: () => {
    const presets = getStorageItem<UserPreset[]>(STORAGE_KEY, []);
    set({ userPresets: presets });
  },

  saveUserPreset: (preset) => {
    const newPreset: UserPreset = {
      ...preset,
      id: `user-${Date.now()}`,
      isBuiltin: false,
    };
    const updated = [...get().userPresets, newPreset];
    set({ userPresets: updated });
    setStorageItem(STORAGE_KEY, updated);
  },

  deleteUserPreset: (id) => {
    const updated = get().userPresets.filter((p) => p.id !== id);
    set({ userPresets: updated });
    setStorageItem(STORAGE_KEY, updated);
  },
}));
