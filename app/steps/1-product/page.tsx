"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import ProductSearch from "@/components/step1/ProductSearch";
import ProductPreview from "@/components/step1/ProductPreview";
import ContentTypeSelector from "@/components/step1/ContentTypeSelector";
import { useWorkflow } from "@/hooks/useWorkflow";

export default function Step1Page() {
  const router = useRouter();
  const { selectedScenario, setScenario, setStep } = useWorkflow();
  const [contentType, setContentType] = useState("pdp");

  const handleNext = () => {
    if (!selectedScenario || contentType !== "pdp") {
      return;
    }
    setStep(2);
    router.push("/steps/2-market");
  };

  const canProceed = selectedScenario !== null && contentType === "pdp";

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
      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <ProductSearch
          onSelectScenario={setScenario}
          selectedScenarioId={selectedScenario?.id || null}
        />
        <ProductPreview scenario={selectedScenario} />
      </div>
      <ContentTypeSelector selectedType={contentType} onSelectType={setContentType} />
    </StepLayout>
  );
}
