import { SafetyConfig } from "../types";

export const calculateSafetyScore = (
  config: SafetyConfig
): number => {
  let score = 0;

  if (config.cctv) score += 30;
  if (config.guards) score += 30;
  if (config.biometrics) score += 40;

  return score;
};
