"use client";

import { AlertTriangle, CheckCircle } from "lucide-react";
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
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <h3 className={`text-sm font-semibold ${tone}`}>{title}</h3>
        <span className="text-xs text-gray-400">{items.length}개</span>
      </div>
      <ul className="mt-3 space-y-2 text-sm text-gray-700">
        {items.map((item) => (
          <li
            key={item.componentId}
            className="flex items-center justify-between gap-2 rounded-md border border-gray-100 px-2.5 py-2"
          >
            <div>
              <p className="text-sm font-medium text-gray-800">
                {item.componentNameKo}
              </p>
              <p className="text-xs text-gray-400">{item.componentName}</p>
            </div>
            {item.missingFromOriginal ? (
              <span className="flex items-center gap-1 rounded-full bg-orange-100 px-2 py-1 text-xs text-orange-700">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                원본에 없음
              </span>
            ) : (
              <span className="flex items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
                <CheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                원본에 있음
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold text-gray-800">
            선택된 마켓 요구사항
          </h2>
          <p className="text-xs text-gray-500">
            {selectedMarkets.map((market) => market.name).join(" + ")}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-orange-50 px-3 py-2 text-xs text-orange-700">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          추가 생성 필요 {merged.missingCount}개
        </div>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {renderGroup("필수 (Required)", "text-red-600", merged.required)}
        {renderGroup(
          "권장 (Strongly Recommended)",
          "text-blue-600",
          merged.stronglyRecommended
        )}
        {renderGroup("선택 (Optional)", "text-gray-600", merged.optional)}
      </div>
    </div>
  );
}
