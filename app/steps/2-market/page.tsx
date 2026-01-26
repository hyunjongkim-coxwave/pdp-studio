"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import RegionSelector from "@/components/step2/RegionSelector";
import MarketSelector from "@/components/step2/MarketSelector";
import MarketRequirements from "@/components/step2/MarketRequirements";
import { useWorkflow } from "@/hooks/useWorkflow";
import { useMarkets } from "@/hooks/useMarkets";
import { useComponents } from "@/hooks/useComponents";

export default function Step2Page() {
  const router = useRouter();
  const { selectedScenario, setMarkets, setStep } = useWorkflow();
  const { markets, regions, loading: marketsLoading } = useMarkets();
  const { components, loading: componentsLoading } = useComponents();

  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedMarketIds, setSelectedMarketIds] = useState<string[]>([]);

  useEffect(() => {
    if (!selectedScenario) {
      router.replace("/steps/1-product");
    }
  }, [router, selectedScenario]);

  const filteredMarkets = useMemo(() => {
    if (!selectedRegion) {
      return markets;
    }
    return markets.filter((market) => market.region === selectedRegion);
  }, [markets, selectedRegion]);

  const selectedMarketObjects = useMemo(() => {
    return markets.filter((market) => selectedMarketIds.includes(market.id));
  }, [markets, selectedMarketIds]);

  const handleToggleMarket = (marketId: string) => {
    setSelectedMarketIds((prev) =>
      prev.includes(marketId) ? prev.filter((id) => id !== marketId) : [...prev, marketId]
    );
  };

  const handleSelectAll = () => {
    if (selectedMarketIds.length === filteredMarkets.length) {
      setSelectedMarketIds([]);
    } else {
      setSelectedMarketIds(filteredMarkets.map((market) => market.id));
    }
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
    setSelectedMarketIds([]);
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
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <div className="space-y-6">
          <RegionSelector
            regions={regions}
            selectedRegion={selectedRegion}
            onSelectRegion={handleRegionChange}
          />
          <MarketSelector
            markets={filteredMarkets}
            selectedMarketIds={selectedMarketIds}
            onToggleMarket={handleToggleMarket}
            onSelectAll={handleSelectAll}
          />
        </div>
        <MarketRequirements
          selectedMarkets={selectedMarketObjects}
          originalComponents={selectedScenario.original_components}
          components={components}
        />
      </div>
    </StepLayout>
  );
}
