"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import StepLayout from "@/components/layout/StepLayout";
import OutlineBuilder from "@/components/step3/OutlineBuilder";
import AddComponentModal from "@/components/step3/AddComponentModal";
import Button from "@/components/common/Button";
import { useWorkflow } from "@/hooks/useWorkflow";
import { useComponents } from "@/hooks/useComponents";
import { mergeMarketRequirements } from "@/lib/mergeRequirements";
import type { OutlineComponent } from "@/lib/types";

export default function Step3Page() {
  const router = useRouter();
  const { selectedScenario, selectedMarkets, setOutlineComponents, setStep } =
    useWorkflow();
  const { components: componentsMaster, loading } = useComponents();

  const [outline, setOutline] = useState<OutlineComponent[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (!selectedScenario || selectedMarkets.length === 0 || componentsMaster.length === 0) {
      return;
    }

    const merged = mergeMarketRequirements(
      selectedMarkets,
      selectedScenario.original_components,
      componentsMaster
    );

    const allRequirements = [
      ...merged.required,
      ...merged.stronglyRecommended,
      ...merged.optional,
    ];

    // 핵심 특징(key_features)을 5개로 확장 (1-3-features ~ 1-7-features)
    const keyFeatureImages = [
      "/assets/scenarios/scenario-04/original/1-3-features.png",
      "/assets/scenarios/scenario-04/original/1-4-features.png",
      "/assets/scenarios/scenario-04/original/1-5-features.png",
      "/assets/scenarios/scenario-04/original/1-6-features.png",
      "/assets/scenarios/scenario-04/original/1-7-features.png",
    ];

    const expandedRequirements: typeof allRequirements = [];
    allRequirements.forEach((req) => {
      if (req.componentId === "key_features") {
        // 핵심 특징 1~5 로 확장
        for (let i = 1; i <= 5; i++) {
          expandedRequirements.push({
            ...req,
            componentId: `key_features_${i}`,
            componentName: `Key Features ${i}`,
            componentNameKo: `핵심 특징 ${i}`,
          });
        }
      } else {
        expandedRequirements.push(req);
      }
    });

    const initialOutline: OutlineComponent[] = expandedRequirements.map((req, index) => {
      // 핵심 특징의 경우 scenario-04 이미지 사용
      let imageUrl: string | undefined;
      if (req.componentId.startsWith("key_features_")) {
        const featureIndex = parseInt(req.componentId.replace("key_features_", ""), 10) - 1;
        imageUrl = keyFeatureImages[featureIndex];
      } else if (!req.missingFromOriginal) {
        imageUrl = selectedScenario.component_images.original[req.componentId];
      }

      return {
        id: req.componentId,
        name: req.componentName,
        nameKo: req.componentNameKo,
        level: req.level,
        status: req.missingFromOriginal ? "missing" : "original",
        order: index + 1,
        prompt: "",
        keywords: [],
        imageUrl,
      };
    });

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOutline(initialOutline);
  }, [selectedScenario, selectedMarkets, componentsMaster]);

  const handleReorder = (newOutline: OutlineComponent[]) => {
    setOutline(newOutline.map((component, index) => ({ ...component, order: index + 1 })));
  };

  const handleUpdateComponent = (id: string, updates: Partial<OutlineComponent>) => {
    setOutline((prev) => prev.map((item) => (item.id === id ? { ...item, ...updates } : item)));
  };

  const handleRemoveComponent = (id: string) => {
    setOutline((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddComponent = (componentId: string) => {
    const component = componentsMaster.find((item) => item.id === componentId);
    if (!component || !selectedScenario) {
      return;
    }

    const isOriginal = selectedScenario.original_components.includes(component.id);

    const newComponent: OutlineComponent = {
      id: component.id,
      name: component.name,
      nameKo: component.name_ko,
      level: "optional",
      status: isOriginal ? "original" : "missing",
      order: outline.length + 1,
      prompt: "",
      keywords: [],
      imageUrl: isOriginal
        ? selectedScenario.component_images.original[component.id]
        : undefined,
    };

    setOutline((prev) => [...prev, newComponent]);
    setIsAddModalOpen(false);
  };

  const handleGenerate = () => {
    if (outline.length === 0) {
      return;
    }
    setIsGenerating(true);
    const snapshot = [...outline];
    setTimeout(() => {
      setOutlineComponents(snapshot);
      setStep(4);
      router.push("/steps/4-editor");
    }, 2000);
  };

  const availableComponents = useMemo(() => {
    const usedIds = new Set(outline.map((item) => item.id));
    return componentsMaster.filter((component) => !usedIds.has(component.id));
  }, [outline, componentsMaster]);

  const handlePrev = () => {
    router.push("/steps/2-market");
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  if (selectedMarkets.length === 0) {
    router.replace("/steps/2-market");
    return null;
  }

  if (loading) {
    return (
      <StepLayout currentStep={3} completedSteps={[1, 2]} onPrev={handlePrev} canPrev>
        <p className="text-sm text-gray-500">로딩 중...</p>
      </StepLayout>
    );
  }

  return (
    <StepLayout
      currentStep={3}
      completedSteps={[1, 2]}
      onPrev={handlePrev}
      canPrev
      hideNext
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 3: PDP 아웃라인 구성</h1>
        <p className="mt-2 text-sm text-gray-600">
          컴포넌트 순서를 조정하고 프롬프트/키워드를 입력하세요.
        </p>
      </div>
      <div className="space-y-6">
        <OutlineBuilder
          components={outline}
          onReorder={handleReorder}
          onUpdateComponent={handleUpdateComponent}
          onRemoveComponent={handleRemoveComponent}
          onAddComponent={() => setIsAddModalOpen(true)}
        />
        <div className="flex justify-end">
          <Button
            variant="primary"
            size="lg"
            onClick={handleGenerate}
            disabled={isGenerating || outline.length === 0}
          >
            {isGenerating ? "생성 중..." : "AI 생성하기 →"}
          </Button>
        </div>
      </div>
      <AddComponentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        availableComponents={availableComponents}
        onAdd={handleAddComponent}
      />
      {isGenerating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80">
          <div className="flex flex-col items-center gap-3 rounded-lg bg-white px-6 py-4 shadow-lg">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
            <p className="text-sm text-gray-600">생성 중...</p>
          </div>
        </div>
      )}
    </StepLayout>
  );
}
