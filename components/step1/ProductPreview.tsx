"use client";

import type { Scenario } from "@/lib/types";
import ImageWithFallback from "@/components/common/ImageWithFallback";

interface ProductPreviewProps {
  scenario: Scenario | null;
  isLoading?: boolean;
}

const formatComponentLabel = (value: string) => {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

export default function ProductPreview({ scenario, isLoading }: ProductPreviewProps) {
  if (isLoading) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 bg-white p-6 text-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
        <p className="mt-3 text-sm text-gray-500">미리보기를 불러오는 중...</p>
      </div>
    );
  }

  if (!scenario) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-lg border border-dashed border-gray-200 bg-white p-6 text-center">
        <p className="text-sm text-gray-500">제품을 선택하세요.</p>
      </div>
    );
  }

  const originalImages =
    scenario.original_pdp_images && scenario.original_pdp_images.length > 0
      ? scenario.original_pdp_images
      : [scenario.original_pdp_image];

  return (
    <div className="flex h-full flex-col rounded-lg border border-gray-200 bg-white p-4">
      <h2 className="text-sm font-semibold text-gray-800">원본 D2C PDP 미리보기</h2>
      <div className="mt-3 h-[780px] overflow-y-auto rounded-lg border border-gray-100 bg-gray-50 p-3">
        <div className="space-y-3">
          {originalImages.map((image) => (
            <ImageWithFallback
              key={image}
              src={image}
              alt={`${scenario.product.name} PDP`}
              fallbackType="pdp-full"
              status="original"
              className="w-full rounded-md object-cover"
            />
          ))}
        </div>
      </div>
      <div className="mt-4">
        <p className="text-xs font-semibold text-gray-500">분석된 컴포넌트</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {scenario.original_components.map((component) => (
            <span
              key={component}
              className="rounded-full border border-gray-200 bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700"
            >
              {formatComponentLabel(component)}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
