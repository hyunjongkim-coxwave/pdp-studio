# Codex 작업 지시서 #006

**작업**: Phase 5 - Step 4 (콘텐츠 수정/에디터) 구현
**참조**: 기획서 섹션 4.5
**중요**: 대부분 UI 시연용 (실제 기능 없음)

---

## 화면 구조 (기획서 4.5)

```
┌───────────────┬─────────────────────────────────┬───────────────────────┐
│ 버드아이뷰    │        미리보기                  │    AI 어시스턴트      │
│ ┌───────────┐│  ┌─────────────────────────────┐ │  ┌─────────────────┐ │
│ │ [전체     ││  │                             │ │  │ 무엇을 도와     │ │
│ │  축소     ││  │   생성된 PDP 미리보기        │ │  │ 드릴까요?       │ │
│ │  썸네일]  ││  │   (스크롤 가능)              │ │  │                 │ │
│ │           ││  │                             │ │  │ [Hero 컴포넌트  │ │
│ │ ─────────││  │   클릭하면 해당 컴포넌트     │ │  │  선택됨]        │ │
│ │ [현재     ││  │   선택됨                     │ │  │                 │ │
│ │  뷰포트] ││  │                             │ │  │ > 이미지의 배경 │ │
│ │           ││  │                             │ │  │   색을 흰색으로 │ │
│ └───────────┘│  │                             │ │  │   변경해줘      │ │
│               │  │                             │ │  │                 │ │
│ 버전 히스토리 │  └─────────────────────────────┘ │  │ [전송]          │ │
│ ┌───────────┐│                                   │  └─────────────────┘ │
│ │ v3 현재   ││  에디터 툴바                      │                       │
│ │ v2 10분전 ││  [□ 도형] [T 텍스트] [↩ 실행취소]│                       │
│ │ v1 30분전 ││  [🖼 이미지] [레이어] [확대/축소] │                       │
│ └───────────┘│                                   │                       │
└───────────────┴─────────────────────────────────┴───────────────────────┘
```

---

## 작업 1: Step 4 컴포넌트 생성

### `/components/step4/BirdEyeView.tsx`

```typescript
interface BirdEyeViewProps {
  components: OutlineComponent[];
  selectedId: string | null;
  onSelectComponent: (id: string) => void;
}
```

기능:
- 전체 PDP 축소 썸네일 표시 (컴포넌트별 블록)
- 현재 보고 있는 영역 뷰포트 박스 표시
- 클릭 시 해당 컴포넌트 선택

### `/components/step4/EditorCanvas.tsx`

```typescript
interface EditorCanvasProps {
  scenario: Scenario;
  components: OutlineComponent[];
  selectedId: string | null;
  onSelectComponent: (id: string) => void;
}
```

기능:
- 생성된 PDP 이미지 표시 (`final_pdp_image` 또는 컴포넌트별)
- Placeholder 사용 (실제 이미지 없으면)
- 스크롤 가능
- 컴포넌트 영역 클릭 시 선택 (테두리 하이라이트)

### `/components/step4/AIChat.tsx`

```typescript
interface AIChatProps {
  selectedComponent: OutlineComponent | null;
}
```

기능 (UI만):
- 선택된 컴포넌트 표시
- 채팅 메시지 목록 (하드코딩)
- 입력창 + 전송 버튼
- 전송 시 "AI가 처리 중입니다..." 토스트 (실제 AI 없음)

미리 정의된 응답 예시:
```typescript
const mockResponses = [
  "네, 배경색을 흰색으로 변경했습니다.",
  "텍스트 크기를 20% 키웠습니다.",
  "이미지 위치를 중앙으로 조정했습니다.",
];
```

### `/components/step4/VersionHistory.tsx`

```typescript
interface VersionHistoryProps {
  onSelectVersion: (versionId: string) => void;
}
```

기능 (UI만):
- 버전 목록 표시 (하드코딩)
- 클릭 시 "해당 버전으로 되돌리시겠습니까?" 확인 모달
- 확인 시 토스트만 표시 (실제 변경 없음)

```typescript
const mockVersions = [
  { id: 'v3', label: 'v3 (현재)', time: '방금 전' },
  { id: 'v2', label: 'v2', time: '10분 전' },
  { id: 'v1', label: 'v1', time: '30분 전' },
];
```

### `/components/step4/EditorToolbar.tsx`

```typescript
interface EditorToolbarProps {
  onToolClick: (tool: string) => void;
}
```

기능 (UI만):
- 툴 버튼들: 도형, 텍스트, 실행취소, 이미지, 레이어, 확대/축소
- 클릭 시 "준비 중" 토스트

```typescript
const tools = [
  { id: 'shape', icon: Square, label: '도형' },
  { id: 'text', icon: Type, label: '텍스트' },
  { id: 'undo', icon: Undo, label: '실행취소' },
  { id: 'image', icon: ImageIcon, label: '이미지' },
  { id: 'layers', icon: Layers, label: '레이어' },
  { id: 'zoom', icon: ZoomIn, label: '확대/축소' },
];
```

---

## 작업 2: Step 4 페이지 통합

### `/app/steps/4-editor/page.tsx`

```typescript
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { BirdEyeView } from '@/components/step4/BirdEyeView';
import { EditorCanvas } from '@/components/step4/EditorCanvas';
import { AIChat } from '@/components/step4/AIChat';
import { VersionHistory } from '@/components/step4/VersionHistory';
import { EditorToolbar } from '@/components/step4/EditorToolbar';
import { useWorkflow } from '@/hooks/useWorkflow';
import { useToast } from '@/hooks/useToast';

export default function Step4Page() {
  const router = useRouter();
  const { selectedScenario, outlineComponents, setStep } = useWorkflow();
  const { addToast } = useToast();
  const [selectedComponentId, setSelectedComponentId] = useState<string | null>(null);

  const selectedComponent = outlineComponents.find(c => c.id === selectedComponentId) || null;

  const handleToolClick = (tool: string) => {
    addToast(`${tool} 기능은 준비 중입니다.`, 'info');
  };

  const handleVersionSelect = (versionId: string) => {
    addToast(`버전 ${versionId}로 되돌렸습니다.`, 'success');
  };

  const handleNext = () => {
    setStep(5);
    router.push('/steps/5-seo-geo');
  };

  const handlePrev = () => {
    router.push('/steps/3-outline');
  };

  if (!selectedScenario) {
    router.push('/steps/1-product');
    return null;
  }

  return (
    <StepLayout
      currentStep={4}
      title="콘텐츠 수정"
      onNext={handleNext}
      onPrev={handlePrev}
      canNext={true}
      canPrev={true}
      nextLabel="검토하기 →"
    >
      <div className="grid grid-cols-12 gap-4 h-[calc(100vh-250px)]">
        {/* 좌측: 버드아이뷰 + 버전 히스토리 */}
        <div className="col-span-2 space-y-4">
          <BirdEyeView
            components={outlineComponents}
            selectedId={selectedComponentId}
            onSelectComponent={setSelectedComponentId}
          />
          <VersionHistory onSelectVersion={handleVersionSelect} />
        </div>

        {/* 중앙: 에디터 캔버스 + 툴바 */}
        <div className="col-span-7 flex flex-col">
          <EditorCanvas
            scenario={selectedScenario}
            components={outlineComponents}
            selectedId={selectedComponentId}
            onSelectComponent={setSelectedComponentId}
          />
          <EditorToolbar onToolClick={handleToolClick} />
        </div>

        {/* 우측: AI 채팅 */}
        <div className="col-span-3">
          <AIChat selectedComponent={selectedComponent} />
        </div>
      </div>
    </StepLayout>
  );
}
```

---

## 스타일 참고

- 3단 레이아웃: `grid grid-cols-12`
- 버드아이뷰: `bg-gray-100 rounded-lg p-2`
- 뷰포트 박스: `border-2 border-blue-500`
- 에디터 캔버스: `bg-white border rounded-lg overflow-auto flex-1`
- 선택된 컴포넌트: `ring-2 ring-blue-500`
- AI 채팅: `bg-gray-50 rounded-lg p-4 h-full flex flex-col`
- 채팅 메시지: `bg-white rounded-lg p-3 shadow-sm`
- 툴바: `flex gap-2 p-2 bg-gray-100 rounded-lg mt-2`
- 툴 버튼: `p-2 hover:bg-gray-200 rounded`

---

## 완료 후 체크리스트

- [ ] `npm run dev`로 Step 4 페이지 확인
- [ ] Step 3에서 "AI 생성하기" 클릭 시 Step 4로 이동
- [ ] 버드아이뷰에 컴포넌트 목록 표시
- [ ] 컴포넌트 클릭 시 선택 상태 표시
- [ ] AI 채팅 UI 표시 (메시지 전송 시 토스트)
- [ ] 버전 히스토리 클릭 시 토스트
- [ ] 툴바 클릭 시 "준비 중" 토스트
- [ ] "검토하기" 클릭 시 Step 5로 이동
- [ ] `.context/PROGRESS.md` 업데이트
- [ ] `.context/HANDOFF.md` 업데이트

---

## 참고

- 기획서: `/pdp-asset-generator-prompt.md` 섹션 4.5
- 시나리오 데이터: `selectedScenario.final_pdp_image`
- 아이콘: lucide-react (Square, Type, Undo, Image, Layers, ZoomIn 등)
