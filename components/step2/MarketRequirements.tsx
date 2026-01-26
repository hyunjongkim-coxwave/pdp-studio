"use client";

import { AlertTriangle } from "lucide-react";
import type { Component, Market } from "@/lib/types";
import { mergeMarketRequirements } from "@/lib/mergeRequirements";

interface MarketRequirementsProps {
  selectedMarkets: Market[];
  originalComponents: string[];
  components: Component[];
}

export default function MarketRequirements({
  selectedMarkets,
  originalComponents,
  components,
}: MarketRequirementsProps) {
  if (selectedMarkets.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 bg-white p-6 text-center">
        <p className="text-sm text-gray-500">마켓을 선택하면 요구사항을 표시합니다.</p>
      </div>
    );
  }

  const merged = mergeMarketRequirements(
    selectedMarkets,
    originalComponents,
    components
  );

  const renderGroup = (
    title: string,
    tone: string,
    items: typeof merged.required
  ) => (
    <div className="rounded-lg border border-gray-200 p-4">
      <h3 className={`text-sm font-semibold ${tone}`}>{title}</h3>
      <ul className="mt-3 space-y-2 text-sm text-gray-700">
        {items.map((item) => (
          <li key={item.componentId} className="flex items-center gap-2">
            <span>{item.componentNameKo}</span>
            {item.missingFromOriginal && (
              <span className="flex items-center gap-1 text-xs text-orange-600">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                원본에 없음
              </span>
            )}
          </li>
        ))}
        {items.length === 0 && (
          <li className="text-xs text-gray-400">해당 항목 없음</li>
        )}
      </ul>
    </div>
  );

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-gray-800">
          선택된 마켓 요구사항
        </h2>
        <p className="text-xs text-gray-500">
          {selectedMarkets.map((market) => market.name).join(" + ")}
        </p>
      </div>
      <div className="mt-4 space-y-4">
        {renderGroup("필수 (Required)", "text-red-600", merged.required)}
        {renderGroup(
          "권장 (Strongly Recommended)",
          "text-blue-600",
          merged.stronglyRecommended
        )}
        {renderGroup("선택 (Optional)", "text-gray-600", merged.optional)}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-md bg-orange-50 px-3 py-2 text-xs text-orange-700">
        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
        {merged.missingCount}개 컴포넌트 추가 생성 필요
      </div>
    </div>
  );
}
