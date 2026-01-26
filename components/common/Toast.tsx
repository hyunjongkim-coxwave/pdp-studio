interface ToastProps {
  message: string;
  type: "success" | "error" | "info" | "warning";
  isVisible: boolean;
}

const typeStyles: Record<ToastProps["type"], string> = {
  success: "border-green-200 bg-green-50 text-green-800",
  error: "border-red-200 bg-red-50 text-red-800",
  info: "border-blue-200 bg-blue-50 text-blue-800",
  warning: "border-yellow-200 bg-yellow-50 text-yellow-800",
};

export default function Toast({ message, type, isVisible }: ToastProps) {
  return (
    <div
      className={`w-full rounded-lg border px-4 py-3 text-sm shadow-sm transition-all duration-200 ${typeStyles[type]} ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
      role="status"
    >
      {message}
    </div>
  );
}
