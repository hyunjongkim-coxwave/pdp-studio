"use client";

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function PromptInput({ value, onChange, placeholder }: PromptInputProps) {
  return (
    <textarea
      className="w-full resize-none rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      rows={3}
      value={value}
      placeholder={placeholder ?? "프롬프트를 입력하세요"}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}
