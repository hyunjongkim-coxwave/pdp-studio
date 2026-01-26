"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import BirdEyeView from "@/components/step4/BirdEyeView";
import EditorCanvas from "@/components/step4/EditorCanvas";
import AIChat from "@/components/step4/AIChat";
import VersionHistory from "@/components/step4/VersionHistory";
import EditorToolbar from "@/components/step4/EditorToolbar";
import { useWorkflow } from "@/hooks/useWorkflow";
import { useToast } from "@/hooks/useToast";

export default function Step4Page() {
  const router = useRouter();
  const { selectedScenario, outlineComponents, setStep } = useWorkflow();
  const { addToast } = useToast();
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  const selectedComponent =
    outlineComponents.find((component) => component.id === selectedComponentId) || null;

  const handleToolClick = (tool: string) => {
    addToast(`${tool} 기능은 준비 중입니다.`, "info");
  };

  const handleVersionSelect = (versionId: string) => {
    addToast(`버전 ${versionId}로 되돌렸습니다.`, "success");
  };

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
        <h1 className="text-2xl font-semibold">Step 4: 콘텐츠 수정</h1>
        <p className="mt-2 text-sm text-gray-600">
          에디터 화면은 UI 시연용입니다. 실제 편집 기능은 포함되지 않습니다.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-12 lg:items-stretch">
        <div className="space-y-4 lg:col-span-2">
          <BirdEyeView
            components={outlineComponents}
            selectedId={selectedComponentId}
            onSelectComponent={setSelectedComponentId}
          />
          <VersionHistory onSelectVersion={handleVersionSelect} />
        </div>
        <div className="flex flex-col gap-3 lg:col-span-7">
          <EditorToolbar onToolClick={handleToolClick} />
          <EditorCanvas
            scenario={selectedScenario}
            components={outlineComponents}
            selectedId={selectedComponentId}
            onSelectComponent={setSelectedComponentId}
          />
        </div>
        <div className="lg:col-span-3">
          <AIChat selectedComponent={selectedComponent} />
        </div>
      </div>
    </StepLayout>
  );
}
