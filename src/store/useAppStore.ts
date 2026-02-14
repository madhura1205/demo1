import { create } from "zustand";
import { SafetyConfig } from "@/features/safety/types";

type AppState = {
  safetyConfig: SafetyConfig;
  setSafetyConfig: (
    config: Partial<SafetyConfig>
  ) => void;
};

export const useAppStore = create<AppState>((set) => ({
  safetyConfig: {
    cctv: true,
    guards: true,
    biometrics: false,
  },

  setSafetyConfig: (config) =>
    set((state) => ({
      safetyConfig: {
        ...state.safetyConfig,
        ...config,
      },
    })),
}));
