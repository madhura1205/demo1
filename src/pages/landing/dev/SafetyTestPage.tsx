import {
  SafetyToggle,
  SafetyScore,
} from "@/features/safety";

export default function SafetyTestPage() {
  return (
    <div className="grid grid-cols-2 gap-6 p-10">
      <SafetyToggle />
      <SafetyScore />
    </div>
  );
}
