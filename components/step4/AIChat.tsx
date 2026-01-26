"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "assistant" | "user" | "system";
  text: string;
}

const mockResponses = [
  "Hero 이미지의 배경색을 흰색으로 변경했습니다. 제품이 더 돋보이도록 그림자 효과도 추가했습니다.",
  "Key Features 섹션의 레이아웃을 2x2 그리드로 재구성했습니다. 각 특징별 이미지와 설명이 더 균형있게 배치되었습니다.",
  "스펙 테이블의 폰트 크기를 14px로 조정하고 행 간격을 넓혔습니다. 가독성이 개선되었습니다.",
  "Warranty 섹션에 LG 브랜드 색상(#A50034)을 적용했습니다. 보증 정보가 더 눈에 띄게 강조됩니다.",
  "모든 이미지에 대해 WebP 포맷 변환을 완료했습니다. 페이지 로딩 속도가 약 30% 개선될 것으로 예상됩니다.",
];

export default function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "안녕하세요! LG gram Pro PDP 콘텐츠 편집을 도와드리겠습니다. 이미지, 텍스트, 레이아웃 등 수정이 필요한 부분을 말씀해주세요.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isProcessing) {
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsProcessing(true);

    // 3초 후 AI 응답
    setTimeout(() => {
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      const assistantMessage: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        text: randomResponse,
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsProcessing(false);
    }, 3000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-gradient-to-r from-[#A50034] to-[#c71b4a] px-4 py-3">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-white" />
          <h2 className="text-sm font-semibold text-white">AI 어시스턴트</h2>
        </div>
        <p className="mt-1 text-xs text-white/80">
          콘텐츠 수정 요청을 입력하세요
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-[#A50034] text-white"
              }`}
            >
              {message.role === "user" ? (
                <User className="h-4 w-4" />
              ) : (
                <Bot className="h-4 w-4" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2.5 text-sm ${
                message.role === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {message.text}
            </div>
          </div>
        ))}

        {/* Processing indicator */}
        {isProcessing && (
          <div className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#A50034] text-white">
              <Bot className="h-4 w-4" />
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-sm text-gray-600">
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>작업 중입니다...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center gap-2">
          <input
            className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm outline-none focus:border-[#A50034] focus:ring-2 focus:ring-[#A50034]/20"
            placeholder="수정 요청을 입력하세요..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isProcessing}
          />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#A50034] text-white transition-colors hover:bg-[#8a002c] disabled:cursor-not-allowed disabled:opacity-50"
            onClick={handleSend}
            disabled={isProcessing || !input.trim()}
            aria-label="전송"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
