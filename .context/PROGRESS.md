# 작업 진행 상황

**마지막 업데이트**: 2026-01-28
**업데이트 담당**: Claude Code

---

## Phase 1: 프로젝트 초기 설정

- [x] Next.js 14+ 프로젝트 생성
- [x] TypeScript, Tailwind CSS, ESLint 설정
- [x] 디렉토리 구조 생성
- [x] 공통 타입 정의 (`lib/types.ts`)
- [x] 전역 상태 관리 설정 (Zustand)

## Phase 2: JSON 데이터 생성

- [x] `/public/data/components.json`
- [x] `/public/data/markets.json`
- [x] `/public/data/scenarios.json`
- [x] `/public/data/seo-checklist.json`
- [x] `/public/data/geo-checklist.json`
- [x] `/public/data/legal-risks.json`

## Phase 3: 공통 레이아웃 및 컴포넌트

- [x] 메인 레이아웃 (헤더, 네비게이션)
- [x] `Stepper.tsx`
- [x] `Placeholder.tsx`
- [x] `ComponentBadge.tsx`
- [x] `Modal.tsx`, `Button.tsx`
- [x] Toast 시스템

## Phase 4: Step 1-3 구현

### Step 1: 제품/콘텐츠 지정
- [x] `ProductSearch.tsx` (검색 전 결과 숨김)
- [x] `ProductPreview.tsx` (높이 1.5배 확대)
- [x] `ContentTypeSelector.tsx`
- [x] Step 1 페이지 통합

### Step 2: 3rd Party 지정
- [x] 리전/국가/마켓 상단 가로 배치
- [x] `MarketRequirements.tsx` (3열 카드 + 설명)
- [x] `mergeRequirements.ts`
- [x] Step 2 페이지 통합

### Step 3: 아웃라인 구성
- [x] `OutlineBuilder.tsx`
- [x] `ComponentCard.tsx` (60% 이미지 비율)
- [x] 핵심특징 5개로 확장
- [x] `PromptInput.tsx`
- [x] Step 3 페이지 통합

## Phase 5: Step 4-7 구현

### Step 4: 콘텐츠 수정 (에디터)
- [x] `ProductHTMLView.tsx` (HTML 뷰 + 법적 고지)
- [x] `AIChat.tsx` (3초 로딩 + 브리핑)
- [x] 콘텐츠 높이 1000px
- [x] Step 4 페이지 통합
- [x] ~~BirdEyeView, EditorToolbar, VersionHistory, EditorCanvas~~ (삭제됨)

### Step 5: SEO/GEO 검토
- [x] `SEOChecklist.tsx`
- [x] `GEOChecklist.tsx`
- [x] HTML 코드 보기 토글
- [x] 좌우 영역 1000px
- [x] Step 5 페이지 통합

### Step 6: 법무 검토
- [x] `LegalRiskList.tsx`
- [x] HTML 코드 보기 토글
- [x] 좌우 영역 1000px
- [x] Step 6 페이지 통합

### Step 7: Preview 및 업로드
- [x] 타겟 마켓 업로드 영역 강조
- [x] HTML 뷰 1000px
- [x] Step 7 페이지 통합
- [x] ~~PreviewPanel, CMSUploader~~ (삭제됨)

## Phase 6: 폴리싱

- [x] 페이지 전환 로딩 오버레이
- [x] 로딩 상태 처리
- [x] 토스트 메시지 통합
- [ ] 반응형 조정
- [ ] 전체 플로우 테스트

## 최근 변경 (2026-01-28)

- [x] Step 4 법적 고지 섹션 추가 (Compliance, Trademark, Disclaimer, Environmental)
- [x] Step 4/5/6/7 콘텐츠 높이 2배 (500px → 1000px)
- [x] Step 5/6 우측 스크롤 제거
- [x] Step 7 타겟 마켓 업로드 영역 강조 (그라데이션, 큰 버튼, 설명)
- [x] 불필요한 폴더/파일 정리 예정

## 삭제된 파일/폴더

- `Amazon-17inch-gram-pro/` → `public/assets/scenarios/scenario-04/`로 이동됨
- `ebay-deutch/` → `public/ebay-deutch/`로 복사됨
- `CODEX_TASK_*.md`, `GEMINI_TASK_*.md` → 완료된 태스크
- `components/step4/BirdEyeView.tsx`
- `components/step4/EditorToolbar.tsx`
- `components/step4/VersionHistory.tsx`
- `components/step4/EditorCanvas.tsx`
- `components/step7/PreviewPanel.tsx`
- `components/step7/CMSUploader.tsx`
