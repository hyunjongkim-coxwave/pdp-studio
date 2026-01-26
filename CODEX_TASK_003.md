# Codex 작업 지시서 #003

**작업**: Phase 4 - Step 1 (제품/콘텐츠 지정) 구현
**참조**: 기획서 섹션 4.2

---

## 화면 구조 (기획서 4.2)

```
┌─────────────────────┬───────────────────────────────────────┐
│                     │                                       │
│  [카테고리 선택 ▼]  │     원본 D2C PDP 미리보기              │
│                     │  ┌─────────────────────────────────┐  │
│  🔍 제품명 검색     │  │   (선택된 제품의 원본 PDP       │  │
│  ┌───────────────┐  │  │    긴 이미지 스크롤 뷰)         │  │
│  │               │  │  │                                 │  │
│  └───────────────┘  │  └─────────────────────────────────┘  │
│                     │                                       │
│  검색 결과:         │  분석된 컴포넌트:                     │
│  ┌───────────────┐  │  ┌─────┐ ┌─────┐ ┌─────┐             │
│  │ [썸네일] 제품1│  │  │ USP │ │리뷰 │ │라인업│             │
│  └───────────────┘  │  └─────┘ └─────┘ └─────┘             │
│                     │                                       │
├─────────────────────┴───────────────────────────────────────┤
│ 생성 유형 선택                                               │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ │   PDP    │ │   PLP    │ │  배너    │ │ 썸네일   │        │
│ │ ● 선택됨 │ │ (준비중) │ │ (준비중) │ │ (준비중) │        │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘        │
└─────────────────────────────────────────────────────────────┘
```

---

## 작업 1: Step 1 컴포넌트 생성

### `/components/step1/ProductSearch.tsx`

```typescript
interface ProductSearchProps {
  onSelectScenario: (scenario: Scenario) => void;
  selectedScenarioId: string | null;
}
```

기능:
- 카테고리 드롭다운 (고정값: "가전/전자")
- 검색 입력창 (입력 시 시나리오 필터링)
- 시나리오 목록 표시 (scenarios.json에서 로드)
- 각 항목: 썸네일 + 제품명 + SKU
- 클릭 시 `onSelectScenario` 호출

### `/components/step1/ProductPreview.tsx`

```typescript
interface ProductPreviewProps {
  scenario: Scenario | null;
}
```

기능:
- 선택된 시나리오 없으면 "제품을 선택하세요" 안내
- 선택되면:
  - 원본 PDP 이미지 표시 (`original_pdp_image`)
  - ImageWithFallback 사용 (이미지 없으면 Placeholder)
  - 스크롤 가능한 컨테이너
- 하단에 "분석된 컴포넌트" 뱃지 목록 (`original_components`)

### `/components/step1/ContentTypeSelector.tsx`

```typescript
interface ContentTypeSelectorProps {
  selectedType: string;
  onSelectType: (type: string) => void;
}
```

기능:
- 4개 타입: PDP, PLP, 배너, 썸네일
- PDP만 선택 가능, 나머지는 "준비 중" 표시
- 선택된 타입 하이라이트

---

## 작업 2: Step 1 페이지 통합

### `/app/steps/1-product/page.tsx`

```typescript
'use client';

import { useState, useEffect } from 'react';
import { StepLayout } from '@/components/layout/StepLayout';
import { ProductSearch } from '@/components/step1/ProductSearch';
import { ProductPreview } from '@/components/step1/ProductPreview';
import { ContentTypeSelector } from '@/components/step1/ContentTypeSelector';
import { useWorkflow } from '@/hooks/useWorkflow';
import { Scenario } from '@/lib/types';

export default function Step1Page() {
  const { selectedScenario, setScenario, setStep } = useWorkflow();
  const [contentType, setContentType] = useState('pdp');

  const handleNext = () => {
    if (selectedScenario) {
      setStep(2);
      // router.push('/steps/2-market');
    }
  };

  const canProceed = selectedScenario !== null && contentType === 'pdp';

  return (
    <StepLayout
      currentStep={1}
      title="제품 및 콘텐츠 유형 선택"
      onNext={handleNext}
      canNext={canProceed}
    >
      <div className="grid grid-cols-2 gap-6">
        <ProductSearch
          onSelectScenario={setScenario}
          selectedScenarioId={selectedScenario?.id || null}
        />
        <ProductPreview scenario={selectedScenario} />
      </div>
      <ContentTypeSelector
        selectedType={contentType}
        onSelectType={setContentType}
      />
    </StepLayout>
  );
}
```

---

## 작업 3: 데이터 로딩 유틸리티

### `/lib/data.ts`

```typescript
import { Scenario, Component, Market, Region } from './types';

// 시나리오 데이터 로드
export async function getScenarios(): Promise<Scenario[]> {
  const res = await fetch('/data/scenarios.json');
  const data = await res.json();
  return data.scenarios;
}

// 컴포넌트 마스터 데이터 로드
export async function getComponents(): Promise<Component[]> {
  const res = await fetch('/data/components.json');
  const data = await res.json();
  return data.components;
}

// 마켓 데이터 로드
export async function getMarkets(): Promise<{ regions: Region[]; markets: Market[] }> {
  const res = await fetch('/data/markets.json');
  return res.json();
}
```

### `/hooks/useScenarios.ts`

```typescript
import { useState, useEffect } from 'react';
import { Scenario } from '@/lib/types';
import { getScenarios } from '@/lib/data';

export function useScenarios() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getScenarios()
      .then(setScenarios)
      .finally(() => setLoading(false));
  }, []);

  return { scenarios, loading };
}
```

---

## 작업 4: 라우팅 설정

### `next.config.js` 또는 미들웨어 없이 간단히:

Step 1 페이지에서 "다음" 클릭 시 `/steps/2-market`으로 이동
- `next/navigation`의 `useRouter` 사용

---

## 스타일 참고

- 좌측 패널: `w-1/3` 또는 `w-[400px]`
- 우측 패널: `flex-1`
- 검색 결과 항목: `p-3 border rounded hover:bg-gray-50 cursor-pointer`
- 선택된 항목: `border-blue-500 bg-blue-50`
- 컴포넌트 뱃지: ComponentBadge 컴포넌트 활용

---

## 완료 후 체크리스트

- [ ] `npm run dev`로 Step 1 페이지 확인
- [ ] 시나리오 3개 목록 표시
- [ ] 시나리오 선택 시 미리보기 표시
- [ ] 분석된 컴포넌트 뱃지 표시
- [ ] "다음" 버튼 클릭 시 Step 2로 이동
- [ ] `.context/PROGRESS.md` 업데이트
- [ ] `.context/HANDOFF.md` 업데이트

---

## 참고

- 기획서: `/pdp-asset-generator-prompt.md` 섹션 4.2
- 시나리오 데이터: `/public/data/scenarios.json`
- 컴포넌트 데이터: `/public/data/components.json`
