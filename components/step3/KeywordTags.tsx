"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface KeywordTagsProps {
  keywords: string[];
  onAdd: (keyword: string) => void;
  onRemove: (keyword: string) => void;
}

export default function KeywordTags({ keywords, onAdd, onRemove }: KeywordTagsProps) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }
    if (!keywords.includes(trimmed)) {
      onAdd(trimmed);
    }
    setInput("");
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {keywords.map((keyword) => (
          <span
            key={keyword}
            className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-700"
          >
            {keyword}
            <button
              type="button"
              className="text-gray-400 hover:text-gray-600"
              onClick={() => onRemove(keyword)}
              aria-label="키워드 삭제"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
      <input
        className="w-full rounded-md border border-gray-200 px-3 py-2 text-xs text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        placeholder="키워드 입력 후 Enter"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            handleAdd();
          }
        }}
      />
    </div>
  );
}
