# Codex 작업 지시서 #001

**작업**: Phase 1 & 2 - 프로젝트 초기 설정 + JSON 데이터 생성
**우선순위**: 높음
**예상 범위**: 프로젝트 전체 기반 작업

---

## 작업 1: Next.js 프로젝트 초기화

### 명령어
```bash
cd /Users/coxwave/Desktop/pdp-studio

# Next.js 프로젝트 생성 (현재 폴더에, 기존 파일 유지)
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"

# 추가 패키지 설치
npm install zustand lucide-react
```

### 설정 확인
- TypeScript: Yes
- Tailwind CSS: Yes
- ESLint: Yes
- App Router: Yes
- src/ directory: No
- import alias: @/*

---

## 작업 2: 디렉토리 구조 생성

```bash
# 디렉토리 생성
mkdir -p app/steps/1-product
mkdir -p app/steps/2-market
mkdir -p app/steps/3-outline
mkdir -p app/steps/4-editor
mkdir -p app/steps/5-seo-geo
mkdir -p app/steps/6-legal
mkdir -p app/steps/7-preview

mkdir -p components/layout
mkdir -p components/step1
mkdir -p components/step2
mkdir -p components/step3
mkdir -p components/step4
mkdir -p components/step5
mkdir -p components/step6
mkdir -p components/step7
mkdir -p components/common

mkdir -p public/data
mkdir -p public/assets/scenarios/scenario-01/original
mkdir -p public/assets/scenarios/scenario-01/generated
mkdir -p public/assets/scenarios/scenario-02/original
mkdir -p public/assets/scenarios/scenario-02/generated
mkdir -p public/assets/scenarios/scenario-03/original
mkdir -p public/assets/scenarios/scenario-03/generated
mkdir -p public/assets/logos

mkdir -p lib
mkdir -p hooks
```

---

## 작업 3: JSON 데이터 파일 생성

기획서 `/pdp-asset-generator-prompt.md` 섹션 3의 JSON 스키마를 그대로 복사하여 생성:

1. `/public/data/components.json` - 섹션 3.1
2. `/public/data/markets.json` - 섹션 3.2
3. `/public/data/scenarios.json` - 섹션 3.3
4. `/public/data/seo-checklist.json` - 섹션 3.4
5. `/public/data/geo-checklist.json` - 섹션 3.5
6. `/public/data/legal-risks.json` - 섹션 3.6

---

## 작업 4: 기본 타입 정의

`/lib/types.ts` 생성:

```typescript
// 컴포넌트 타입
export interface Component {
  id: string;
  name: string;
  name_ko: string;
  description: string;
}

// 마켓 규칙 타입
export type RequiredLevel = 'required' | 'strongly_recommended' | 'optional';

export interface MarketRule {
  component_id: string;
  required_level: RequiredLevel;
  order: number;
}

export interface Market {
  id: string;
  name: string;
  region: string;
  logo: string;
  rules: MarketRule[];
  regional_overrides?: Record<string, Partial<Record<string, RequiredLevel>>>;
}

export interface Region {
  id: string;
  name: string;
}

// 시나리오 타입
export interface Scenario {
  id: string;
  product: {
    sku: string;
    name: string;
    category: string;
    thumbnail: string;
  };
  original_components: string[];
  original_pdp_image: string;
  component_images: {
    original: Record<string, string>;
    generated: Record<string, string>;
  };
  final_pdp_image: string;
  recommended_markets: string[];
}

// SEO/GEO 체크리스트 타입
export type CheckStatus = 'pass' | 'warning' | 'fail';

export interface ChecklistItem {
  id: string;
  name: string;
  description: string;
  status: CheckStatus;
  current_value: string;
  recommendation: string | null;
}

export interface ChecklistSummary {
  total: number;
  pass: number;
  warning: number;
  fail: number;
  score: number;
}

// 법무 리스크 타입
export type RiskSeverity = 'high' | 'medium' | 'low';

export interface LegalRisk {
  id: string;
  severity: RiskSeverity;
  original_text: string;
  issue: string;
  recommendation: string;
  regulation: string;
}

// 워크플로우 상태 타입
export interface OutlineComponent {
  component_id: string;
  order: number;
  status: 'original' | 'generated' | 'missing';
  prompt?: string;
  keywords?: string[];
}

export interface WorkflowState {
  currentStep: number;
  selectedScenario: Scenario | null;
  selectedMarkets: Market[];
  outlineComponents: OutlineComponent[];
}
```

---

## 작업 5: Zustand 스토어 기본 설정

`/hooks/useWorkflow.ts` 생성:

```typescript
import { create } from 'zustand';
import type { Scenario, Market, OutlineComponent } from '@/lib/types';

interface WorkflowStore {
  // State
  currentStep: number;
  selectedScenario: Scenario | null;
  selectedMarkets: Market[];
  outlineComponents: OutlineComponent[];

  // Actions
  setStep: (step: number) => void;
  setScenario: (scenario: Scenario | null) => void;
  setMarkets: (markets: Market[]) => void;
  setOutlineComponents: (components: OutlineComponent[]) => void;
  reset: () => void;
}

const initialState = {
  currentStep: 1,
  selectedScenario: null,
  selectedMarkets: [],
  outlineComponents: [],
};

export const useWorkflow = create<WorkflowStore>((set) => ({
  ...initialState,

  setStep: (step) => set({ currentStep: step }),
  setScenario: (scenario) => set({ selectedScenario: scenario }),
  setMarkets: (markets) => set({ selectedMarkets: markets }),
  setOutlineComponents: (components) => set({ outlineComponents: components }),
  reset: () => set(initialState),
}));
```

---

## 완료 후 체크리스트

- [ ] `npm run dev` 실행 확인
- [ ] 모든 디렉토리 생성 확인
- [ ] JSON 파일 6개 생성 확인
- [ ] `lib/types.ts` 생성 확인
- [ ] `hooks/useWorkflow.ts` 생성 확인
- [ ] `.context/PROGRESS.md` 업데이트
- [ ] `.context/HANDOFF.md` 업데이트

---

## 참고 자료

- 기획서: `/pdp-asset-generator-prompt.md`
- 컨텍스트: `/.context/` 폴더
