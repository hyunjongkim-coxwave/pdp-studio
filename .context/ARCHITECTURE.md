# 아키텍처 결정 사항

## 기술 스택

| 영역 | 기술 | 버전 | 이유 |
|------|------|------|------|
| Framework | Next.js | 14+ | App Router 사용, 기획서 요구사항 |
| Language | TypeScript | - | 타입 안정성 |
| Styling | Tailwind CSS | - | 빠른 UI 개발 |
| State | Zustand | - | 간단한 전역 상태 (Context보다 가벼움) |
| Icons | Lucide React | - | 기획서 지정 |

---

## 디렉토리 구조

```
/app
  /page.tsx                    # Step 1로 리다이렉트
  /steps
    /1-product/page.tsx
    /2-market/page.tsx
    /3-outline/page.tsx
    /4-editor/page.tsx
    /5-seo-geo/page.tsx
    /6-legal/page.tsx
    /7-preview/page.tsx
/components
  /layout                      # Stepper, Sidebar
  /step1 ~ /step7             # 각 단계별 컴포넌트
  /common                      # 공통 UI 컴포넌트
/public
  /data                        # JSON 데이터
  /assets                      # 이미지 (플레이스홀더)
/lib
  types.ts                     # TypeScript 타입
  utils.ts                     # 유틸리티
  mergeRequirements.ts         # 마켓 요구사항 머지
/hooks
  useScenario.ts               # 시나리오 상태
  useWorkflow.ts               # 워크플로우 전역 상태
```

---

## 상태 관리 설계

### 전역 상태 (Zustand)
```typescript
interface WorkflowState {
  currentStep: number;           // 1-7
  selectedScenario: string | null;
  selectedMarkets: string[];
  outlineComponents: OutlineComponent[];
  // ... Step별 상태
}
```

### 상태 흐름
1. Step 1: 시나리오 선택 → `selectedScenario` 설정
2. Step 2: 마켓 선택 → `selectedMarkets` 설정
3. Step 3: 아웃라인 구성 → `outlineComponents` 설정
4. Step 4-7: 각 단계별 로컬 상태 + 전역 참조

---

## 데이터 구조

### JSON 파일 (읽기 전용)
- `components.json`: 15개 컴포넌트 마스터 데이터
- `markets.json`: 10개 마켓 + 규칙
- `scenarios.json`: 3개 시나리오 + 이미지 경로
- `seo-checklist.json`: SEO 체크 항목
- `geo-checklist.json`: GEO 체크 항목
- `legal-risks.json`: 법무 리스크 항목

### 이미지 경로 규칙
```
/public/assets/scenarios/{scenario-id}/
  /original/     # 원본 컴포넌트 이미지
  /generated/    # 생성된 컴포넌트 이미지
  thumbnail.png  # 썸네일
```

---

## 결정 로그

| 날짜 | 결정 | 이유 | 담당 |
|------|------|------|------|
| 2026-01-26 | Zustand 사용 | React Context보다 가볍고 간단 | Claude Code |
| 2026-01-26 | App Router 사용 | Next.js 14+ 권장 방식 | Claude Code |
