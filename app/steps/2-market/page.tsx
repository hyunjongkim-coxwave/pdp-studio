"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import MarketRequirements from "@/components/step2/MarketRequirements";
import { useWorkflow } from "@/hooks/useWorkflow";
import { useMarkets } from "@/hooks/useMarkets";
import { useComponents } from "@/hooks/useComponents";
import ImageWithFallback from "@/components/common/ImageWithFallback";
import type { Region } from "@/lib/types";

const regionCountries: Record<string, { code: string; name: string; flag: string }[]> = {
  global: [
    { code: "US", name: "United States", flag: "🇺🇸" },
    { code: "UK", name: "United Kingdom", flag: "🇬🇧" },
    { code: "CA", name: "Canada", flag: "🇨🇦" },
    { code: "AU", name: "Australia", flag: "🇦🇺" },
    { code: "DE", name: "Germany", flag: "🇩🇪" },
  ],
  sea: [
    { code: "ID", name: "Indonesia", flag: "🇮🇩" },
    { code: "TH", name: "Thailand", flag: "🇹🇭" },
    { code: "VN", name: "Vietnam", flag: "🇻🇳" },
    { code: "PH", name: "Philippines", flag: "🇵🇭" },
    { code: "MY", name: "Malaysia", flag: "🇲🇾" },
  ],
  eu: [
    { code: "DE", name: "Germany", flag: "🇩🇪" },
    { code: "FR", name: "France", flag: "🇫🇷" },
    { code: "IT", name: "Italy", flag: "🇮🇹" },
    { code: "ES", name: "Spain", flag: "🇪🇸" },
    { code: "NL", name: "Netherlands", flag: "🇳🇱" },
  ],
  latam: [
    { code: "BR", name: "Brazil", flag: "🇧🇷" },
    { code: "MX", name: "Mexico", flag: "🇲🇽" },
    { code: "AR", name: "Argentina", flag: "🇦🇷" },
    { code: "CL", name: "Chile", flag: "🇨🇱" },
    { code: "CO", name: "Colombia", flag: "🇨🇴" },
  ],
  india: [
    { code: "IN", name: "India", flag: "🇮🇳" },
    { code: "BD", name: "Bangladesh", flag: "🇧🇩" },
    { code: "PK", name: "Pakistan", flag: "🇵🇰" },
    { code: "LK", name: "Sri Lanka", flag: "🇱🇰" },
  ],
  japan: [
    { code: "JP", name: "Japan", flag: "🇯🇵" },
    { code: "KR", name: "South Korea", flag: "🇰🇷" },
    { code: "TW", name: "Taiwan", flag: "🇹🇼" },
    { code: "HK", name: "Hong Kong", flag: "🇭🇰" },
  ],
};

export default function Step2Page() {
  const router = useRouter();
  const { selectedScenario, setMarkets, setStep } = useWorkflow();
  const { markets, regions, loading: marketsLoading } = useMarkets();
  const { components, loading: componentsLoading } = useComponents();

  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);
  const [selectedMarketIds, setSelectedMarketIds] = useState<string[]>([]);

  useEffect(() => {
    if (!selectedScenario) {
      router.replace("/steps/1-product");
    }
  }, [router, selectedScenario]);

  const selectedMarketObjects = useMemo(() => {
    return markets.filter((market) => selectedMarketIds.includes(market.id));
  }, [markets, selectedMarketIds]);

  const countries = selectedRegion ? regionCountries[selectedRegion] ?? [] : [];

  const handleToggleMarket = (marketId: string) => {
    setSelectedMarketIds((prev) =>
      prev.includes(marketId) ? prev.filter((id) => id !== marketId) : [...prev, marketId]
    );
  };

  const handleNext = () => {
    if (selectedMarketIds.length === 0) {
      return;
    }
    setMarkets(selectedMarketObjects);
    setStep(3);
    router.push("/steps/3-outline");
  };

  const handlePrev = () => {
    router.push("/steps/1-product");
  };

  const handleRegionChange = (regionId: string | null) => {
    setSelectedRegion(regionId);
    setSelectedCountry(null);
  };

  const isReady = !marketsLoading && !componentsLoading && Boolean(selectedScenario);
  const canProceed = selectedMarketIds.length > 0;

  if (!isReady) {
    return (
      <StepLayout
        currentStep={2}
        completedSteps={[1]}
        onPrev={handlePrev}
        canPrev
        canNext={false}
      >
        <p className="text-sm text-gray-500">로딩 중...</p>
      </StepLayout>
    );
  }

  if (!selectedScenario) {
    return null;
  }

  return (
    <StepLayout
      currentStep={2}
      completedSteps={[1]}
      onNext={handleNext}
      onPrev={handlePrev}
      canNext={canProceed}
      canPrev
      nextLabel="다음"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 2: 타겟 마켓 선택</h1>
        <p className="mt-2 text-sm text-gray-600">
          리전과 마켓을 선택하면 요구사항이 자동으로 머지됩니다.
        </p>
      </div>

      {/* 상단: 리전 + 국가 + 마켓 선택 (가로 배치) */}
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        {/* 리전 선택 */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm font-semibold text-gray-800 mb-3">리전 선택</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleRegionChange(null)}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                selectedRegion === null
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              전체
            </button>
            {regions.map((region: Region) => (
              <button
                key={region.id}
                type="button"
                onClick={() => handleRegionChange(region.id)}
                className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                  selectedRegion === region.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {region.name}
              </button>
            ))}
          </div>
        </div>

        {/* 국가 선택 */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm font-semibold text-gray-800 mb-3">국가 선택</p>
          {selectedRegion === null ? (
            <p className="text-sm text-gray-400">리전을 먼저 선택하세요.</p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {countries.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => setSelectedCountry(country.code)}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors ${
                    selectedCountry === country.code
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <span>{country.flag}</span>
                  <span>{country.name}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 마켓 선택 */}
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm font-semibold text-gray-800 mb-3">마켓 선택 (복수)</p>
          <div className="flex flex-wrap gap-2">
            {markets.map((market) => {
              const isSelected = selectedMarketIds.includes(market.id);
              return (
                <button
                  key={market.id}
                  type="button"
                  onClick={() => handleToggleMarket(market.id)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-colors ${
                    isSelected
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <ImageWithFallback
                    src={market.logo}
                    alt={market.name}
                    fallbackType="thumbnail"
                    className="h-5 w-5 rounded object-contain"
                  />
                  <span>{market.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 하단: 요구사항 */}
      <MarketRequirements
        selectedMarkets={selectedMarketObjects}
        originalComponents={selectedScenario.original_components}
        components={components}
      />
    </StepLayout>
  );
}
