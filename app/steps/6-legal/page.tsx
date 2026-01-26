"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import LegalRiskList from "@/components/step6/LegalRiskList";
import { useWorkflow } from "@/hooks/useWorkflow";

export default function Step6Page() {
  const router = useRouter();
  const { selectedScenario, setStep } = useWorkflow();

  const handleNext = () => {
    setStep(7);
    router.push("/steps/7-preview");
  };

  const handlePrev = () => {
    router.push("/steps/5-seo-geo");
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  return (
    <StepLayout
      currentStep={6}
      completedSteps={[1, 2, 3, 4, 5]}
      onNext={handleNext}
      onPrev={handlePrev}
      canNext
      canPrev
      nextLabel="Preview →"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 6: 법무 검토</h1>
        <p className="mt-2 text-sm text-gray-600">
          법적 리스크를 확인하고 수정 제안을 검토하세요.
        </p>
      </div>
      <LegalRiskList />
    </StepLayout>
  );
}
