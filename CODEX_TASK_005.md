# Codex 작업 지시서 #005

**작업**: Phase 4 - Step 3 (아웃라인 구성) 구현
**참조**: 기획서 섹션 4.4

---

## 화면 구조 (기획서 4.4)

```
┌─────────────────────────────────────────────────────────────┐
│ Step 3: PDP 아웃라인 구성                                    │
├─────────────────────────────────────────────────────────────┤
│ 컴포넌트 순서 (드래그로 변경 가능)                           │
│                                                             │
│ 1. ┌─────────────────────────────────────────────────────┐ │
│    │ ≡ Hero                        [필수] [원본 있음]    │ │
│    │ ┌─────────┐ 원본 이미지 사용                        │ │
│    │ │ 미리보기 │                                        │ │
│    │ └─────────┘                                         │ │
│    │ [프롬프트 입력] [키워드 추가]                        │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│ 2. ┌─────────────────────────────────────────────────────┐ │
│    │ ≡ Warranty                   [필수] [⚠️ 생성 필요]  │ │
│    │ ┌─────────┐ 원본에 없음 - 새로 생성됩니다           │ │
│    │ │  ⚠️     │                                        │ │
│    │ └─────────┘                                         │ │
│    │ [프롬프트: 보증 기간, 조건 등...]                    │ │
│    └─────────────────────────────────────────────────────┘ │
│                                                             │
│ [+ 컴포넌트 추가]                                           │
│                                                             │
│                              [AI 생성하기 →]                │
└─────────────────────────────────────────────────────────────┘
```

---

## 작업 1: Step 3 컴포넌트 생성

### `/components/step3/ComponentCard.tsx`

```typescript
interface ComponentCardProps {
  component: {
    id: string;
    name: string;
    nameKo: string;
    level: 'required' | 'strongly_recommended' | 'optional';
    status: 'original' | 'generated' | 'missing';
    imageUrl?: string;
    prompt?: string;
    keywords?: string[];
  };
  index: number;
  onUpdatePrompt: (id: string, prompt: string) => void;
  onUpdateKeywords: (id: string, keywords: string[]) => void;
  onRemove: (id: string) => void;
  dragHandleProps?: any;  // react-beautiful-dnd 또는 직접 구현
}
```

기능:
- 드래그 핸들 (≡ 아이콘)
- 컴포넌트 이름 + 한글명
- ComponentBadge (필수/권장/선택)
- 상태 뱃지 (원본 있음 / 생성 필요)
- 이미지 미리보기 또는 Placeholder
- 프롬프트 입력 textarea
- 키워드 태그 입력 (추가/삭제)
- 삭제 버튼 (필수 컴포넌트는 경고 표시)

### `/components/step3/OutlineBuilder.tsx`

```typescript
interface OutlineBuilderProps {
  components: OutlineComponent[];
  onReorder: (components: OutlineComponent[]) => void;
  onUpdateComponent: (id: string, updates: Partial<OutlineComponent>) => void;
  onRemoveComponent: (id: string) => void;
  onAddComponent: (componentId: string) => void;
}
```

기능:
- ComponentCard 목록 렌더링
- 드래그 앤 드롭으로 순서 변경 (간단히 구현: 위/아래 버튼도 가능)
- "+ 컴포넌트 추가" 버튼 → 모달

### `/components/step3/AddComponentModal.tsx`

```typescript
interface AddComponentModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableComponents: Component[];  // 아직 추가 안 된 컴포넌트
  onAdd: (componentId: string) => void;
}
```

기능:
- 컴포넌트 목록 표시
- 각 항목 클릭 시 추가
- 이미 있는 컴포넌트는 비활성화

### `/components/step3/PromptInput.tsx`

```typescript
interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}
```

기능:
- textarea 래퍼
- 자동 높이 조절 (선택)

### `/components/step3/KeywordTags.tsx`

```typescript
interface KeywordTagsProps {
  keywords: string[];
  onAdd: (keyword: string) => void;
  onRemove: (keyword: string) => void;
}
```

기능:
- 태그 목록 표시
- 입력창 + Enter로 추가
- X 버튼으로 삭제

---

## 작업 2: 아웃라인 상태 타입

### `/lib/types.ts`에 추가 (이미 있으면 확인)

```typescript
export interface OutlineComponent {
  id: string;           // component_id
  name: string;
  nameKo: string;
  level: 'required' | 'strongly_recommended' | 'optional';
  status: 'original' | 'missing';  // 원본에 있는지
  order: number;
  prompt: string;
  keywords: string[];
  imageUrl?: string;    // 원본 이미지 경로
}
```

---

## 작업 3: Step 3 페이지 통합

### `/app/steps/3-outline/page.tsx`

```typescript
'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { OutlineBuilder } from '@/components/step3/OutlineBuilder';
import { AddComponentModal } from '@/components/step3/AddComponentModal';
import { useWorkflow } from '@/hooks/useWorkflow';
import { useComponents } from '@/hooks/useComponents';
import { mergeMarketRequirements } from '@/lib/mergeRequirements';
import { OutlineComponent } from '@/lib/types';
import { Button } from '@/components/common/Button';

export default function Step3Page() {
  const router = useRouter();
  const { selectedScenario, selectedMarkets, setOutlineComponents, setStep } = useWorkflow();
  const { components: componentsMaster } = useComponents();

  const [outline, setOutline] = useState<OutlineComponent[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  // 초기 아웃라인 구성 (마켓 요구사항 기반)
  useEffect(() => {
    if (!selectedScenario || !selectedMarkets.length || !componentsMaster.length) return;

    const merged = mergeMarketRequirements(
      selectedMarkets,
      selectedScenario.original_components,
      componentsMaster
    );

    const allRequirements = [
      ...merged.required,
      ...merged.stronglyRecommended,
      ...merged.optional
    ];

    const initialOutline: OutlineComponent[] = allRequirements.map((req, idx) => ({
      id: req.componentId,
      name: req.componentName,
      nameKo: req.componentNameKo,
      level: req.level,
      status: req.missingFromOriginal ? 'missing' : 'original',
      order: idx + 1,
      prompt: '',
      keywords: [],
      imageUrl: req.missingFromOriginal
        ? undefined
        : selectedScenario.component_images.original[req.componentId]
    }));

    setOutline(initialOutline);
  }, [selectedScenario, selectedMarkets, componentsMaster]);

  // 순서 변경
  const handleReorder = (newOutline: OutlineComponent[]) => {
    setOutline(newOutline.map((c, idx) => ({ ...c, order: idx + 1 })));
  };

  // 컴포넌트 업데이트
  const handleUpdateComponent = (id: string, updates: Partial<OutlineComponent>) => {
    setOutline(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };

  // 컴포넌트 삭제
  const handleRemoveComponent = (id: string) => {
    setOutline(prev => prev.filter(c => c.id !== id));
  };

  // 컴포넌트 추가
  const handleAddComponent = (componentId: string) => {
    const comp = componentsMaster.find(c => c.id === componentId);
    if (!comp) return;

    const newComponent: OutlineComponent = {
      id: comp.id,
      name: comp.name,
      nameKo: comp.name_ko,
      level: 'optional',
      status: selectedScenario?.original_components.includes(comp.id) ? 'original' : 'missing',
      order: outline.length + 1,
      prompt: '',
      keywords: [],
    };

    setOutline(prev => [...prev, newComponent]);
    setIsAddModalOpen(false);
  };

  // AI 생성하기
  const handleGenerate = async () => {
    setIsGenerating(true);
    // 시뮬레이션: 2초 후 다음 단계로
    await new Promise(resolve => setTimeout(resolve, 2000));
    setOutlineComponents(outline);
    setStep(4);
    router.push('/steps/4-editor');
  };

  // 추가 가능한 컴포넌트 (아직 아웃라인에 없는 것)
  const availableComponents = useMemo(() => {
    const usedIds = new Set(outline.map(c => c.id));
    return componentsMaster.filter(c => !usedIds.has(c.id));
  }, [outline, componentsMaster]);

  const handlePrev = () => {
    router.push('/steps/2-market');
  };

  if (!selectedScenario || !selectedMarkets.length) {
    router.push('/steps/1-product');
    return null;
  }

  return (
    <StepLayout
      currentStep={3}
      title="PDP 아웃라인 구성"
      onPrev={handlePrev}
      canPrev={true}
      hideNext={true}  // 커스텀 버튼 사용
    >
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
            {isGenerating ? '생성 중...' : 'AI 생성하기 →'}
          </Button>
        </div>
      </div>

      <AddComponentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        availableComponents={availableComponents}
        onAdd={handleAddComponent}
      />
    </StepLayout>
  );
}
```

---

## 작업 4: 드래그 앤 드롭 (간단 구현)

복잡한 라이브러리 대신 **위/아래 버튼**으로 순서 변경:

```typescript
// OutlineBuilder.tsx 내부
const moveUp = (index: number) => {
  if (index === 0) return;
  const newList = [...components];
  [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
  onReorder(newList);
};

const moveDown = (index: number) => {
  if (index === components.length - 1) return;
  const newList = [...components];
  [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
  onReorder(newList);
};
```

---

## 스타일 참고

- 컴포넌트 카드: `border rounded-lg p-4 bg-white shadow-sm`
- 원본 있음 뱃지: `bg-blue-100 text-blue-700`
- 생성 필요 뱃지: `bg-orange-100 text-orange-700`
- 프롬프트 textarea: `w-full border rounded p-2 text-sm`
- 키워드 태그: `inline-flex items-center gap-1 px-2 py-1 bg-gray-100 rounded text-sm`
- 추가 버튼: `border-dashed border-2 border-gray-300 p-4 text-center`
- AI 생성 버튼: `bg-blue-600 text-white px-6 py-3 text-lg`

---

## 완료 후 체크리스트

- [ ] `npm run dev`로 Step 3 페이지 확인
- [ ] Step 2에서 "다음" 클릭 시 Step 3로 이동
- [ ] 마켓 요구사항 기반 아웃라인 자동 생성
- [ ] 컴포넌트 순서 변경 (위/아래 버튼)
- [ ] 프롬프트/키워드 입력 가능
- [ ] 컴포넌트 추가/삭제 가능
- [ ] "AI 생성하기" 클릭 시 로딩 후 Step 4로 이동
- [ ] `.context/PROGRESS.md` 업데이트
- [ ] `.context/HANDOFF.md` 업데이트

---

## 참고

- 기획서: `/pdp-asset-generator-prompt.md` 섹션 4.4
- 컴포넌트 데이터: `/public/data/components.json`
- mergeRequirements: `/lib/mergeRequirements.ts`
