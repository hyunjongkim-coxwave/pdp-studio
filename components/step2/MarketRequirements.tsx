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
      <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 bg-white p-6 text-center">
        <p className="text-sm text-gray-500">마켓을 선택하면 요구사항을 표시합니다.</p>
      </div>
    );
  }

  const merged = mergeMarketRequirements(
    selectedMarkets,
    originalComponents,
    components
  );

  const levelStyles = {
    required: {
      bg: "bg-red-50",
      border: "border-red-200",
      badge: "bg-red-100 text-red-700",
    },
    stronglyRecommended: {
      bg: "bg-blue-50",
      border: "border-blue-200",
      badge: "bg-blue-100 text-blue-700",
    },
    optional: {
      bg: "bg-gray-50",
      border: "border-gray-200",
      badge: "bg-gray-100 text-gray-700",
    },
  };

  const renderItem = (
    item: typeof merged.required[0],
    style: typeof levelStyles.required
  ) => {
    const componentDetail = components.find((c) => c.id === item.componentId);
    return (
      <div
        key={item.componentId}
        className={`rounded-lg border ${style.border} ${style.bg} p-4`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">
              {item.componentNameKo}
            </p>
            <p className="text-xs text-gray-500">{item.componentName}</p>
          </div>
          {item.missingFromOriginal ? (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-orange-100 px-2 py-1 text-xs text-orange-700">
              <AlertTriangle className="h-3 w-3" aria-hidden="true" />
              원본에 없음
            </span>
          ) : (
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-green-100 px-2 py-1 text-xs text-green-700">
              <CheckCircle className="h-3 w-3" aria-hidden="true" />
              원본에 있음
            </span>
          )}
        </div>
        {componentDetail?.description && (
          <p className="mt-2 text-xs text-gray-600 leading-relaxed">
            {componentDetail.description}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-800">
            선택된 마켓 요구사항
          </h2>
          <p className="text-sm text-gray-500">
            {selectedMarkets.map((market) => market.name).join(" + ")}
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-md bg-orange-50 px-3 py-2 text-sm text-orange-700">
          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          추가 생성 필요 {merged.missingCount}개
        </div>
      </div>

      {/* 가로 3칸 배치 */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* 필수 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${levelStyles.required.badge}`}>
              필수 (Required)
            </span>
            <span className="text-sm text-gray-400">{merged.required.length}개</span>
          </div>
          <div className="space-y-3">
            {merged.required.map((item) => renderItem(item, levelStyles.required))}
            {merged.required.length === 0 && (
              <p className="text-sm text-gray-400">해당 항목 없음</p>
            )}
          </div>
        </div>

        {/* 권장 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${levelStyles.stronglyRecommended.badge}`}>
              권장 (Strongly Recommended)
            </span>
            <span className="text-sm text-gray-400">{merged.stronglyRecommended.length}개</span>
          </div>
          <div className="space-y-3">
            {merged.stronglyRecommended.map((item) => renderItem(item, levelStyles.stronglyRecommended))}
            {merged.stronglyRecommended.length === 0 && (
              <p className="text-sm text-gray-400">해당 항목 없음</p>
            )}
          </div>
        </div>

        {/* 선택 */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className={`rounded-full px-3 py-1 text-sm font-semibold ${levelStyles.optional.badge}`}>
              선택 (Optional)
            </span>
            <span className="text-sm text-gray-400">{merged.optional.length}개</span>
          </div>
          <div className="space-y-3">
            {merged.optional.map((item) => renderItem(item, levelStyles.optional))}
            {merged.optional.length === 0 && (
              <p className="text-sm text-gray-400">해당 항목 없음</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
