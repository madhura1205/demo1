import { useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import { calculateSafetyScore } from "../utils/calculateSafetyScore";

export default function SafetyScore() {
  const safetyConfig = useAppStore((s) => s.safetyConfig);

  const score = useMemo(
    () => calculateSafetyScore(safetyConfig),
    [safetyConfig]
  );

  const getColor = () => {
    if (score < 40) return "bg-red-500";
    if (score < 70) return "bg-yellow-400";
    return "bg-green-500";
  };

  return (
    <div className="p-5 bg-white rounded-xl shadow space-y-2">
      <p className="text-sm text-gray-500">
        Safety Score
      </p>

      <div className="flex items-center gap-3">
        <div
          className={`h-3 w-full rounded ${getColor()}`}
        />
        <span className="font-semibold text-lg">
          {score}
        </span>
      </div>
    </div>
  );
}
