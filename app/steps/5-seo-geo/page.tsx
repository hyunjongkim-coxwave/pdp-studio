"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import SEOChecklist from "@/components/step5/SEOChecklist";
import GEOChecklist from "@/components/step5/GEOChecklist";
import { useWorkflow } from "@/hooks/useWorkflow";

export default function Step5Page() {
  const router = useRouter();
  const { selectedScenario, setStep } = useWorkflow();
  const [activeTab, setActiveTab] = useState<"seo" | "geo">("seo");

  const handleNext = () => {
    setStep(6);
    router.push("/steps/6-legal");
  };

  const handlePrev = () => {
    router.push("/steps/4-editor");
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  return (
    <StepLayout
      currentStep={5}
      completedSteps={[1, 2, 3, 4]}
      onNext={handleNext}
      onPrev={handlePrev}
      canNext
      canPrev
      nextLabel="법무 검토 →"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 5: SEO/GEO 검토</h1>
        <p className="mt-2 text-sm text-gray-600">
          SEO 및 GEO 체크리스트 결과를 확인하세요.
        </p>
      </div>
      <div className="rounded-lg border border-gray-200 bg-white p-2">
        <div className="flex gap-2">
          <button
            type="button"
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium ${
              activeTab === "seo" ? "bg-blue-600 text-white" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("seo")}
          >
            SEO
          </button>
          <button
            type="button"
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium ${
              activeTab === "geo" ? "bg-blue-600 text-white" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("geo")}
          >
            GEO
          </button>
        </div>
      </div>
      <div className="mt-6">{activeTab === "seo" ? <SEOChecklist /> : <GEOChecklist />}</div>
    </StepLayout>
  );
}
