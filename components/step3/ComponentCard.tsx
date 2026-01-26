"use client";

import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import type { OutlineComponent } from "@/lib/types";
import ComponentBadge from "@/components/common/ComponentBadge";
import ImageWithFallback from "@/components/common/ImageWithFallback";
import PromptInput from "@/components/step3/PromptInput";
import KeywordTags from "@/components/step3/KeywordTags";

interface ComponentCardProps {
  component: OutlineComponent;
  index: number;
  onUpdatePrompt: (id: string, prompt: string) => void;
  onUpdateKeywords: (id: string, keywords: string[]) => void;
  onRemove: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  canMoveUp: boolean;
  canMoveDown: boolean;
}

const statusStyles: Record<OutlineComponent["status"], string> = {
  original: "bg-blue-100 text-blue-700",
  generated: "bg-green-100 text-green-700",
  missing: "bg-orange-100 text-orange-700",
};

const statusLabels: Record<OutlineComponent["status"], string> = {
  original: "원본 있음",
  generated: "생성됨",
  missing: "생성 필요",
};

export default function ComponentCard({
  component,
  index,
  onUpdatePrompt,
  onUpdateKeywords,
  onRemove,
  onMoveUp,
  onMoveDown,
  canMoveUp,
  canMoveDown,
}: ComponentCardProps) {
  const handleRemove = () => {
    if (component.level === "required") {
      const confirmed = window.confirm("필수 컴포넌트입니다. 삭제하시겠습니까?");
      if (!confirmed) {
        return;
      }
    }
    onRemove(component.id);
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-1 text-xs text-gray-400">
            <button
              type="button"
              onClick={() => onMoveUp(component.id)}
              disabled={!canMoveUp}
              className="rounded p-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="위로 이동"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <span>{index + 1}</span>
            <button
              type="button"
              onClick={() => onMoveDown(component.id)}
              disabled={!canMoveDown}
              className="rounded p-1 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="아래로 이동"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-gray-900">
                {component.nameKo}
              </h3>
              <span className="text-xs text-gray-400">{component.name}</span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <ComponentBadge level={component.level} />
              <span
                className={`rounded-full px-2 py-1 text-xs font-medium ${
                  statusStyles[component.status]
                }`}
              >
                {statusLabels[component.status]}
              </span>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-red-500"
          onClick={handleRemove}
        >
          <Trash2 className="h-4 w-4" />
          삭제
        </button>
      </div>

      <div className="mt-4 flex gap-4">
        {/* 이미지 영역: 60% */}
        <div className="w-[60%] shrink-0">
          <ImageWithFallback
            src={component.imageUrl || ""}
            alt={component.nameKo}
            fallbackType="component"
            componentName={component.nameKo}
            status={component.status}
            className="aspect-[4/3] w-full rounded-md object-cover"
          />
        </div>
        {/* 입력 영역: 40% */}
        <div className="flex-1 space-y-3">
          <PromptInput
            value={component.prompt}
            onChange={(value) => onUpdatePrompt(component.id, value)}
            placeholder="프롬프트를 입력하세요"
            rows={3}
          />
          <KeywordTags
            keywords={component.keywords}
            onAdd={(keyword) =>
              onUpdateKeywords(component.id, [...component.keywords, keyword])
            }
            onRemove={(keyword) =>
              onUpdateKeywords(
                component.id,
                component.keywords.filter((item) => item !== keyword)
              )
            }
          />
        </div>
      </div>
    </div>
  );
}
