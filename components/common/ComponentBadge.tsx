interface ComponentBadgeProps {
  level: "required" | "strongly_recommended" | "optional";
}

const badgeStyles: Record<ComponentBadgeProps["level"], string> = {
  required: "border-red-300 bg-red-100 text-red-700",
  strongly_recommended: "border-blue-300 bg-blue-100 text-blue-700",
  optional: "border-gray-300 bg-gray-100 text-gray-600",
};

const badgeLabels: Record<ComponentBadgeProps["level"], string> = {
  required: "필수",
  strongly_recommended: "권장",
  optional: "선택",
};

export default function ComponentBadge({ level }: ComponentBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium ${badgeStyles[level]}`}
    >
      {badgeLabels[level]}
    </span>
  );
}
