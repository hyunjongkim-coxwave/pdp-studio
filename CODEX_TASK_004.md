# Codex 작업 지시서 #004

**작업**: Phase 4 - Step 2 (3rd Party 마켓 지정) 구현
**참조**: 기획서 섹션 4.3

---

## 화면 구조 (기획서 4.3)

```
┌─────────────────────┬───────────────────────────────────────┐
│                     │                                       │
│  리전 선택          │  선택된 마켓 요구사항                   │
│  ○ Global General   │                                       │
│  ○ Southeast Asia   │  eBay DE + OTTO 공통 요구사항:        │
│  ○ Europe           │  ┌─────────────────────────────────┐  │
│  ○ Latin America    │  │ 필수 (Required)                 │  │
│  ○ India            │  │ • Hero                          │  │
│  ○ Japan            │  │ • Specs Table                   │  │
│                     │  │ • Warranty ⚠️ 원본에 없음        │  │
│  마켓 선택 (복수)   │  │ • Legal & Safety                │  │
│  ┌───────────────┐  │  ├─────────────────────────────────┤  │
│  │ □ All         │  │  │ 권장 (Strongly Recommended)     │  │
│  │ ☑ eBay DE     │  │  │ • Key Features                 │  │
│  │ ☑ OTTO        │  │  │ • Detail Shots                 │  │
│  │ □ Lazada      │  │  │ • Shipping ⚠️ 원본에 없음       │  │
│  │ □ Shopee      │  │  ├─────────────────────────────────┤  │
│  │ □ ...         │  │  │ 선택 (Optional)                 │  │
│  └───────────────┘  │  │ • Lifestyle / Usage             │  │
│                     │  └─────────────────────────────────┘  │
│                     │                                       │
│                     │  ⚠️ 3개 컴포넌트 추가 생성 필요        │
└─────────────────────┴───────────────────────────────────────┘
```

---

## 작업 1: Step 2 컴포넌트 생성

### `/components/step2/RegionSelector.tsx`

```typescript
interface RegionSelectorProps {
  regions: Region[];
  selectedRegion: string | null;  // null = 전체
  onSelectRegion: (regionId: string | null) => void;
}
```

기능:
- 리전 라디오 버튼 목록
- "전체" 옵션 포함 (null)
- 선택 시 마켓 목록 필터링

### `/components/step2/MarketSelector.tsx`

```typescript
interface MarketSelectorProps {
  markets: Market[];
  selectedMarketIds: string[];
  onToggleMarket: (marketId: string) => void;
  onSelectAll: () => void;
}
```

기능:
- 체크박스 목록
- "All" 옵션 (모든 마켓 선택)
- 마켓 로고 + 이름 표시
- 복수 선택 가능

### `/components/step2/MarketRequirements.tsx`

```typescript
interface MarketRequirementsProps {
  selectedMarkets: Market[];
  originalComponents: string[];  // 시나리오의 원본 컴포넌트
  components: Component[];       // 컴포넌트 마스터 데이터
}
```

기능:
- 선택된 마켓들의 요구사항 머지하여 표시
- 3단계로 분류: 필수 / 권장 / 선택
- 원본에 없는 컴포넌트는 ⚠️ 아이콘 + "원본에 없음" 표시
- 하단에 "N개 컴포넌트 추가 생성 필요" 요약

---

## 작업 2: 요구사항 머지 로직

### `/lib/mergeRequirements.ts`

```typescript
import { Market, Component } from './types';

export interface MergedRequirement {
  componentId: string;
  componentName: string;
  componentNameKo: string;
  level: 'required' | 'strongly_recommended' | 'optional';
  missingFromOriginal: boolean;
  order: number;
}

export interface MergeResult {
  required: MergedRequirement[];
  stronglyRecommended: MergedRequirement[];
  optional: MergedRequirement[];
  missingCount: number;
}

export function mergeMarketRequirements(
  selectedMarkets: Market[],
  originalComponents: string[],
  componentsMaster: Component[]
): MergeResult {
  // 1. 선택된 마켓들의 모든 규칙 수집
  const allRules = new Map<string, { level: string; order: number }>();

  for (const market of selectedMarkets) {
    for (const rule of market.rules) {
      const existing = allRules.get(rule.component_id);
      const levelPriority = { required: 3, strongly_recommended: 2, optional: 1 };

      if (!existing || levelPriority[rule.required_level] > levelPriority[existing.level]) {
        allRules.set(rule.component_id, {
          level: rule.required_level,
          order: rule.order
        });
      }
    }
  }

  // 2. 결과 분류
  const result: MergeResult = {
    required: [],
    stronglyRecommended: [],
    optional: [],
    missingCount: 0
  };

  for (const [componentId, { level, order }] of allRules) {
    const component = componentsMaster.find(c => c.id === componentId);
    if (!component) continue;

    const missingFromOriginal = !originalComponents.includes(componentId);
    if (missingFromOriginal) result.missingCount++;

    const item: MergedRequirement = {
      componentId,
      componentName: component.name,
      componentNameKo: component.name_ko,
      level: level as MergedRequirement['level'],
      missingFromOriginal,
      order
    };

    if (level === 'required') result.required.push(item);
    else if (level === 'strongly_recommended') result.stronglyRecommended.push(item);
    else result.optional.push(item);
  }

  // 3. 각 그룹 order로 정렬
  result.required.sort((a, b) => a.order - b.order);
  result.stronglyRecommended.sort((a, b) => a.order - b.order);
  result.optional.sort((a, b) => a.order - b.order);

  return result;
}
```

---

## 작업 3: 데이터 훅 추가

### `/hooks/useMarkets.ts`

```typescript
import { useState, useEffect } from 'react';
import { Market, Region } from '@/lib/types';
import { getMarkets } from '@/lib/data';

export function useMarkets() {
  const [markets, setMarkets] = useState<Market[]>([]);
  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMarkets()
      .then(data => {
        setMarkets(data.markets);
        setRegions(data.regions);
      })
      .finally(() => setLoading(false));
  }, []);

  return { markets, regions, loading };
}
```

### `/hooks/useComponents.ts`

```typescript
import { useState, useEffect } from 'react';
import { Component } from '@/lib/types';
import { getComponents } from '@/lib/data';

export function useComponents() {
  const [components, setComponents] = useState<Component[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getComponents()
      .then(setComponents)
      .finally(() => setLoading(false));
  }, []);

  return { components, loading };
}
```

---

## 작업 4: Step 2 페이지 통합

### `/app/steps/2-market/page.tsx`

```typescript
'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { StepLayout } from '@/components/layout/StepLayout';
import { RegionSelector } from '@/components/step2/RegionSelector';
import { MarketSelector } from '@/components/step2/MarketSelector';
import { MarketRequirements } from '@/components/step2/MarketRequirements';
import { useWorkflow } from '@/hooks/useWorkflow';
import { useMarkets } from '@/hooks/useMarkets';
import { useComponents } from '@/hooks/useComponents';

export default function Step2Page() {
  const router = useRouter();
  const { selectedScenario, selectedMarkets, setMarkets, setStep } = useWorkflow();
  const { markets, regions, loading: marketsLoading } = useMarkets();
  const { components, loading: componentsLoading } = useComponents();

  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedMarketIds, setSelectedMarketIds] = useState<string[]>([]);

  // 리전 필터링
  const filteredMarkets = useMemo(() => {
    if (!selectedRegion) return markets;
    return markets.filter(m => m.region === selectedRegion);
  }, [markets, selectedRegion]);

  // 선택된 마켓 객체들
  const selectedMarketObjects = useMemo(() => {
    return markets.filter(m => selectedMarketIds.includes(m.id));
  }, [markets, selectedMarketIds]);

  const handleToggleMarket = (marketId: string) => {
    setSelectedMarketIds(prev =>
      prev.includes(marketId)
        ? prev.filter(id => id !== marketId)
        : [...prev, marketId]
    );
  };

  const handleSelectAll = () => {
    if (selectedMarketIds.length === filteredMarkets.length) {
      setSelectedMarketIds([]);
    } else {
      setSelectedMarketIds(filteredMarkets.map(m => m.id));
    }
  };

  const handleNext = () => {
    setMarkets(selectedMarketObjects);
    setStep(3);
    router.push('/steps/3-outline');
  };

  const handlePrev = () => {
    router.push('/steps/1-product');
  };

  const canProceed = selectedMarketIds.length > 0;

  if (!selectedScenario) {
    router.push('/steps/1-product');
    return null;
  }

  return (
    <StepLayout
      currentStep={2}
      title="타겟 마켓 선택"
      onNext={handleNext}
      onPrev={handlePrev}
      canNext={canProceed}
      canPrev={true}
    >
      <div className="grid grid-cols-2 gap-6 h-full">
        <div className="space-y-6">
          <RegionSelector
            regions={regions}
            selectedRegion={selectedRegion}
            onSelectRegion={setSelectedRegion}
          />
          <MarketSelector
            markets={filteredMarkets}
            selectedMarketIds={selectedMarketIds}
            onToggleMarket={handleToggleMarket}
            onSelectAll={handleSelectAll}
          />
        </div>
        <MarketRequirements
          selectedMarkets={selectedMarketObjects}
          originalComponents={selectedScenario.original_components}
          components={components}
        />
      </div>
    </StepLayout>
  );
}
```

---

## 스타일 참고

- 리전 라디오: `flex items-center gap-2 p-2 rounded hover:bg-gray-50`
- 선택된 리전: `bg-blue-50 border-blue-500`
- 마켓 체크박스: `flex items-center gap-3 p-3 border rounded`
- 선택된 마켓: `border-blue-500 bg-blue-50`
- 요구사항 섹션: `border rounded-lg p-4`
- Required 헤더: `text-red-600 font-semibold`
- Strongly Recommended 헤더: `text-blue-600 font-semibold`
- Optional 헤더: `text-gray-600 font-semibold`
- Missing 아이콘: `text-orange-500` + AlertTriangle from lucide-react

---

## 완료 후 체크리스트

- [ ] `npm run dev`로 Step 2 페이지 확인
- [ ] Step 1에서 "다음" 클릭 시 Step 2로 이동
- [ ] 리전 선택 시 마켓 목록 필터링
- [ ] 마켓 복수 선택 가능
- [ ] 요구사항 머지 결과 표시
- [ ] 원본에 없는 컴포넌트 ⚠️ 표시
- [ ] "다음" 클릭 시 Step 3로 이동
- [ ] `.context/PROGRESS.md` 업데이트
- [ ] `.context/HANDOFF.md` 업데이트

---

## 참고

- 기획서: `/pdp-asset-generator-prompt.md` 섹션 4.3
- 마켓 데이터: `/public/data/markets.json`
- 컴포넌트 데이터: `/public/data/components.json`
