type Props = {
  score: number;
};

export default function SafetyBadge({ score }: Props) {
  let label = "Low";
  let color = "bg-red-500";

  if (score >= 70) {
    label = "Safe";
    color = "bg-green-500";
  } else if (score >= 40) {
    label = "Moderate";
    color = "bg-yellow-400";
  }

  return (
    <span
      className={`px-3 py-1 text-white text-xs rounded-full ${color}`}
    >
      {label}
    </span>
  );
}
