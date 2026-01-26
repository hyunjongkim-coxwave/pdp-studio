"use client";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export default function PromptInput({
  value,
  onChange,
  placeholder,
  rows = 3,
}: PromptInputProps) {
  return (
    <textarea
      className="w-full resize-none rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      rows={rows}
      value={value}
      placeholder={placeholder ?? "프롬프트를 입력하세요"}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
