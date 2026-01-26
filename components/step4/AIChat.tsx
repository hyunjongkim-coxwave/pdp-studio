"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import type { OutlineComponent } from "@/lib/types";
import { useToast } from "@/hooks/useToast";

interface AIChatProps {
  selectedComponent: OutlineComponent | null;
}

const mockMessages = [
  { id: "m1", role: "assistant", text: "무엇을 도와드릴까요?" },
  { id: "m2", role: "system", text: "Hero 컴포넌트 선택됨" },
  { id: "m3", role: "user", text: "이미지의 배경 색을 흰색으로 변경해줘" },
];

export default function AIChat({ selectedComponent }: AIChatProps) {
  const { addToast } = useToast();
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) {
      return;
    }
    setMessage("");
    addToast("AI가 처리 중입니다...", "info");
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-gray-50 p-4">
      <h2 className="text-sm font-semibold text-gray-800">AI 어시스턴트</h2>
      <p className="mt-2 text-xs text-gray-500">
        선택된 컴포넌트: {selectedComponent?.nameKo ?? "없음"}
      </p>
      <div className="mt-4 flex-1 space-y-3 overflow-y-auto">
        {mockMessages.map((message) => (
          <div
            key={message.id}
            className="rounded-lg bg-white p-3 text-xs text-gray-700 shadow-sm"
          >
            {message.text}
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2">
        <input
          className="flex-1 rounded-md border border-gray-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          placeholder="요청 사항을 입력하세요"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-blue-600 text-white hover:bg-blue-700"
          onClick={handleSend}
          aria-label="전송"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
