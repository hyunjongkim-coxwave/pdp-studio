import { AlertTriangle, Image as ImageIcon } from "lucide-react";

interface PlaceholderProps {
  type: "thumbnail" | "pdp-full" | "component";
  componentName?: string;
  status?: "original" | "generated" | "missing";
  width?: number | string;
  height?: number | string;
  className?: string;
}

const statusBorder: Record<NonNullable<PlaceholderProps["status"]>, string> = {
  original: "border-blue-500",
  generated: "border-green-500",
  missing: "border-orange-500",
};

export default function Placeholder({
  type,
  componentName,
  status = "original",
  width,
  height,
  className = "",
}: PlaceholderProps) {
  const label =
    type === "thumbnail"
      ? "제품 이미지"
      : type === "pdp-full"
      ? status === "generated"
        ? "생성된 PDP"
        : "원본 PDP"
      : componentName || "컴포넌트";

  const Icon = status === "missing" ? AlertTriangle : ImageIcon;

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed bg-gray-200 p-4 text-center text-xs text-gray-600 ${statusBorder[status]} ${className}`}
      style={{ width, height }}
    >
      <Icon className="h-6 w-6" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
