"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import PreviewPanel from "@/components/step7/PreviewPanel";
import CMSUploader from "@/components/step7/CMSUploader";
import { useWorkflow } from "@/hooks/useWorkflow";

export default function Step7Page() {
  const router = useRouter();
  const { selectedScenario, selectedMarkets } = useWorkflow();
  const [activeTab, setActiveTab] = useState<"preview" | "cms">("preview");

  const handlePrev = () => {
    router.push("/steps/6-legal");
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  return (
    <StepLayout
      currentStep={7}
      completedSteps={[1, 2, 3, 4, 5, 6]}
      onPrev={handlePrev}
      canPrev
      hideNext
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 7: Preview 및 업로드</h1>
        <p className="mt-2 text-sm text-gray-600">
          최종 결과를 확인하고 공유 또는 업로드를 진행하세요.
        </p>
      </div>
      <div className="rounded-lg border border-gray-200 bg-white p-2">
        <div className="flex gap-2">
          <button
            type="button"
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium ${
              activeTab === "preview" ? "bg-blue-600 text-white" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("preview")}
          >
            최종 Preview 탭
          </button>
          <button
            type="button"
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium ${
              activeTab === "cms" ? "bg-blue-600 text-white" : "text-gray-600"
            }`}
            onClick={() => setActiveTab("cms")}
          >
            CMS 등록 정보 탭
          </button>
        </div>
      </div>
      <div className="mt-6">
        {activeTab === "preview" ? (
          <PreviewPanel scenario={selectedScenario} markets={selectedMarkets} />
        ) : (
          <CMSUploader />
        )}
      </div>
    </StepLayout>
  );
}
