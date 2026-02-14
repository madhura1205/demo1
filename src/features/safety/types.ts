export type SafetyConfig = {
  cctv: boolean;
  guards: boolean;
  biometrics: boolean;
};

export type SafetyLevel = "low" | "moderate" | "safe";
