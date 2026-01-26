"use client";

import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import ProductHTMLView from "@/components/step4/ProductHTMLView";
import AIChat from "@/components/step4/AIChat";
import { useWorkflow } from "@/hooks/useWorkflow";

export default function Step4Page() {
  const router = useRouter();
  const { selectedScenario, setStep } = useWorkflow();

  const handleNext = () => {
    setStep(5);
    router.push("/steps/5-seo-geo");
  };

  const handlePrev = () => {
    router.push("/steps/3-outline");
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  return (
    <StepLayout
      currentStep={4}
      completedSteps={[1, 2, 3]}
      onNext={handleNext}
      onPrev={handlePrev}
      canNext
      canPrev
      nextLabel="검토하기 →"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 4: 콘텐츠 편집</h1>
        <p className="mt-2 text-sm text-gray-600">
          생성된 PDP 콘텐츠를 확인하고 AI 어시스턴트를 통해 수정 요청을 할 수 있습니다.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        {/* 좌측: HTML 뷰 (높이 제한 + 스크롤) */}
        <div className="h-[1000px] overflow-hidden rounded-lg border border-gray-200">
          <ProductHTMLView />
        </div>

        {/* 우측: AI 어시스턴트 */}
        <div className="h-[1000px]">
          <AIChat />
        </div>
      </div>
    </StepLayout>
  );
}
