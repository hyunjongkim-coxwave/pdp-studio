"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import ProductSearch from "@/components/step1/ProductSearch";
import ProductPreview from "@/components/step1/ProductPreview";
import ContentTypeSelector from "@/components/step1/ContentTypeSelector";
import { useWorkflow } from "@/hooks/useWorkflow";
import type { Scenario } from "@/lib/types";

export default function Step1Page() {
  const router = useRouter();
  const { selectedScenario, setScenario, setStep } = useWorkflow();
  const [contentType, setContentType] = useState("pdp");
  const [previewLoading, setPreviewLoading] = useState(false);
  const [pendingScenarioId, setPendingScenarioId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleSelectScenario = (scenario: Scenario) => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setPendingScenarioId(scenario.id);
    setPreviewLoading(true);
    timerRef.current = setTimeout(() => {
      setScenario(scenario);
      setPreviewLoading(false);
      setPendingScenarioId(null);
    }, 2000);
  };

  const handleNext = () => {
    if (!selectedScenario || contentType !== "pdp") {
      return;
    }
    setStep(2);
    router.push("/steps/2-market");
  };

  const canProceed =
    selectedScenario !== null && contentType === "pdp" && !previewLoading;

  return (
    <StepLayout
      currentStep={1}
      completedSteps={[]}
      onNext={handleNext}
      canNext={canProceed}
      nextLabel="다음"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 1: 제품/콘텐츠 지정</h1>
        <p className="mt-2 text-sm text-gray-600">
          제품을 선택하고 생성 유형을 지정하세요.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        {(() => {
          const resolvedSelectedId = pendingScenarioId ?? selectedScenario?.id ?? null;
          return (
            <>
        <ProductSearch
          onSelectScenario={handleSelectScenario}
          selectedScenarioId={resolvedSelectedId}
        />
        <ProductPreview scenario={selectedScenario} isLoading={previewLoading} />
            </>
          );
        })()}
      </div>
      <ContentTypeSelector selectedType={contentType} onSelectType={setContentType} />
    </StepLayout>
  );
}
