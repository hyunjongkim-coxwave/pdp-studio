"use client";

import { Image as ImageIcon, Layers, Square, Type, Undo, ZoomIn } from "lucide-react";

interface EditorToolbarProps {
  onToolClick: (tool: string) => void;
}

const tools = [
  { id: "shape", icon: Square, label: "도형" },
  { id: "text", icon: Type, label: "텍스트" },
  { id: "undo", icon: Undo, label: "실행취소" },
  { id: "image", icon: ImageIcon, label: "이미지" },
  { id: "layers", icon: Layers, label: "레이어" },
  { id: "zoom", icon: ZoomIn, label: "확대/축소" },
];

export default function EditorToolbar({ onToolClick }: EditorToolbarProps) {
  return (
    <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-gray-200 bg-white p-2">
      {tools.map((tool) => {
        const Icon = tool.icon;
        return (
          <button
            key={tool.id}
            type="button"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-xs text-gray-600 hover:bg-gray-100"
            onClick={() => onToolClick(tool.label)}
          >
            <Icon className="h-4 w-4" />
            {tool.label}
          </button>
        );
      })}
    </div>
  );
}
