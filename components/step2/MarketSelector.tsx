"use client";

import ImageWithFallback from "@/components/common/ImageWithFallback";
import type { Market } from "@/lib/types";

interface MarketSelectorProps {
  markets: Market[];
  selectedMarketIds: string[];
  onToggleMarket: (marketId: string) => void;
  onSelectAll: () => void;
}

export default function MarketSelector({
  markets,
  selectedMarketIds,
  onToggleMarket,
  onSelectAll,
}: MarketSelectorProps) {
  const allSelected = markets.length > 0 && selectedMarketIds.length === markets.length;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <p className="text-sm font-semibold text-gray-800">마켓 선택 (복수)</p>
      <div className="mt-4 space-y-3">
        <label
          className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm ${
            allSelected ? "border-blue-500 bg-blue-50" : "border-gray-200"
          }`}
        >
          <input type="checkbox" checked={allSelected} onChange={onSelectAll} />
          All
        </label>
        {markets.map((market) => {
          const isSelected = selectedMarketIds.includes(market.id);
          return (
            <label
              key={market.id}
              className={`flex cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 text-sm transition-colors ${
                isSelected
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={() => onToggleMarket(market.id)}
              />
              <ImageWithFallback
                src={market.logo}
                alt={market.name}
                fallbackType="thumbnail"
                className="h-6 w-6 rounded object-contain"
              />
              <span>{market.name}</span>
            </label>
          );
        })}
        {markets.length === 0 && (
          <p className="text-sm text-gray-500">선택 가능한 마켓이 없습니다.</p>
        )}
      </div>
    </div>
  );
}
