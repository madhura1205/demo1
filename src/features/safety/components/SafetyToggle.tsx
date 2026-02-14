import { useAppStore } from "@/store/useAppStore";

export default function SafetyToggle() {
  const safetyConfig = useAppStore((s) => s.safetyConfig);
  const setSafetyConfig = useAppStore((s) => s.setSafetyConfig);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">
        Safety Configuration
      </h2>

      {Object.entries(safetyConfig).map(([key, value]) => (
        <label
          key={key}
          className="flex items-center justify-between p-3 bg-white rounded-lg shadow"
        >
          <span className="capitalize">{key}</span>

          <input
            type="checkbox"
            checked={value}
            onChange={() =>
              setSafetyConfig({ [key]: !value })
            }
          />
        </label>
      ))}
    </div>
  );
}
