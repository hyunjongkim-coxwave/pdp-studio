# AI 간 인수인계 노트

---

## 최신 노트

### 2026-01-26 | Codex

**완료한 작업(상세):**
- Step 1: 카테고리 옵션 확장(TV/Audio, Appliance, Heating&Cooling, Computing, Accessories), 검색 버튼/Enter 검색 추가, 미리보기 2초 로딩 후 표시, 분석된 컴포넌트 뱃지 확대
- Step 2: 리전/국가 2depth 선택 추가(국기 포함), 리전 선택과 마켓 선택 독립화, 요구사항 UI를 카드형 3열로 개선, 원본 있음/없음 뱃지 표시
- Step 3: 컴포넌트 카드 이미지 비중 확대(입력 영역 축소)
- Step 4: 생성 이미지 스크롤 영역 고정 높이 + 섹션명 라벨 표기, 툴바 상단 배치
- Step 5/6: LG gram Pro 기준 영문 문구로 SEO/GEO/법무 텍스트 교체
- Step 7: eBay 업로드 시 완료 모달 + 링크 바로가기 추가
- 로고 업데이트: `/public/assets/logos/logo-ebay.png` 반영(시장 로고 경로 정리)
- 공통: Prev/Next 페이지 전환 시 2초 로딩 오버레이 표시, Step 1 미리보기 로딩 중 Next 비활성화
- 추가 자료: `ebay-deutch/` 및 `public/ebay-deutch/`에 eBay 상세 섹션 이미지/설명 파일 추가됨
- HTML 목업: `components/step4/ProductHTMLView.tsx` (ebay-deutch 이미지 사용)

**다음 작업:**
- 전체 플로우 테스트(1→7 이동, 전환 로딩/모달/토스트 확인)
- 필요 시 시나리오4 컴포넌트 매핑과 라벨 보정
- GapAnalysis 컴포넌트 구현 여부 결정

**주의사항:**
- Step 2 리전/국가 선택은 마켓 선택에 영향을 주지 않음
- Step 7 eBay 링크는 현재 placeholder URL

### 2026-01-26 | Codex

**완료한 작업:**
- Step 1 카테고리 확장, 검색 버튼/Enter 검색, 미리보기 2초 로딩, 컴포넌트 뱃지 확대
- Step 2 리전/국가 2depth(국기 포함) 구성, 마켓 선택 독립화, 요구사항 카드형 UI + 원본 있음/없음 배지
- Step 3 컴포넌트 카드 이미지 비중 확대
- Step 4 이미지 스크롤/섹션 라벨 표시, 툴바 상단 이동
- Step 5/6 텍스트를 LG gram Pro 기준 영문 문구로 교체
- 마켓 로고 경로 최신화 및 `public/assets/logos` 추가

**다음 작업:**
- 전체 플로우 테스트 및 로딩/전환 UX 확인
- 필요 시 시나리오4 컴포넌트 매핑/라벨 세부 보정

**주의사항:**
- StepLayout 전환 시 2초 로딩 오버레이 표시 (Prev/Next)
- Step 1 미리보기 로딩 중에는 다음 버튼 비활성화

### 2026-01-26 | Codex

**완료한 작업:**
- LG D2C/Amazon 이미지 파일명 공백 제거 후 `/public/assets/scenarios/scenario-04/`로 복사
- scenario-04 데이터 추가 (원본/생성 PDP 이미지 배열 지원)
- Step 1/4/7 미리보기에서 여러 PDP 이미지 배열 렌더링

**다음 작업:**
- 새 시나리오 실제 동작 확인 (`/steps/1-product`에서 scenario-04 선택)

**주의사항:**
- `final_pdp_image`/`original_pdp_image`는 배열의 첫 이미지로 유지

### 2026-01-26 | Codex

**완료한 작업:**
- Step 5 SEO/GEO 탭 및 체크리스트 UI 구현
- Step 6 법무 검토 UI 구현 (수정/무시 토스트, 모달)
- Step 7 Preview/CMS 탭 및 공유/업로드 UI 구현

**다음 작업:**
- 전체 플로우 테스트 및 Step 5~7 동작 확인
- GapAnalysis 컴포넌트 구현 여부 결정

**주의사항:**
- Step 5/6/7은 목업 동작이며 실제 수정/업로드는 토스트로만 처리

### 2026-01-26 | Codex

**완료한 작업:**
- Step 4 UI 컴포넌트 구현 (BirdEyeView, EditorCanvas, AIChat, VersionHistory, EditorToolbar)
- Step 4 페이지 통합 및 토스트 동작 연결

**다음 작업:**
- Step 5 SEO/GEO 검토 화면 구현

**주의사항:**
- Step 4의 채팅/툴바/버전 기능은 모두 토스트만 표시하는 목업

### 2026-01-26 | Codex

**완료한 작업:**
- Step 3 컴포넌트 구현 (ComponentCard, OutlineBuilder, AddComponentModal, PromptInput, KeywordTags)
- Step 3 페이지 통합 및 아웃라인 자동 생성 로직 연결
- StepLayout에 hideNext 옵션 추가
- OutlineComponent 타입 확장

**다음 작업:**
- Step 4 에디터 화면 구현
- GapAnalysis 컴포넌트 설계 필요

**주의사항:**
- Step 3에서 AI 생성하기 클릭 시 2초 후 Step 4로 이동

### 2026-01-26 | Codex

**완료한 작업:**
- Step 2 컴포넌트 구현 (RegionSelector, MarketSelector, MarketRequirements)
- 마켓 요구사항 머지 로직 추가 (`lib/mergeRequirements.ts`)
- 마켓/컴포넌트 데이터 훅 추가 (`hooks/useMarkets.ts`, `hooks/useComponents.ts`)
- Step 2 페이지 통합 및 라우팅 연결 (`/steps/3-outline`)

**다음 작업:**
- Step 3 컴포넌트/페이지 구현
- Step 2 요구사항 UI 세부 스타일 조정 (필요 시)

**주의사항:**
- Step 2는 선택 시나리오가 없으면 Step 1으로 리다이렉트

### 2026-01-26 | Codex

**완료한 작업:**
- Step 1 컴포넌트 구현 (ProductSearch, ProductPreview, ContentTypeSelector)
- 시나리오 데이터 로딩 유틸 및 훅 추가 (`lib/data.ts`, `hooks/useScenarios.ts`)
- Step 1 페이지 통합 및 라우팅 연결 (`/steps/2-market`)

**다음 작업:**
- Step 2 컴포넌트/페이지 구현
- 필요 시 컴포넌트 라벨 매핑(원본 컴포넌트 한글명)

**주의사항:**
- `npm run dev` 실행 시 기존 dev 서버가 있으면 포트 충돌 가능

### 2026-01-26 | Codex

**완료한 작업:**
- 공통 레이아웃 구성 요소 추가 (Header, Stepper, StepNavigation, StepLayout)
- 공통 UI 컴포넌트 추가 (Button, Modal, ComponentBadge)
- 플레이스홀더/이미지 폴백 추가 (Placeholder, ImageWithFallback)
- Toast 시스템 추가 (Toast, ToastContainer, useToast)
- Step 1 페이지에 StepLayout 적용
- 레이아웃에 ToastContainer 연결

**다음 작업:**
- Step 1 상세 UI 구현 시작
- Step 2~7 페이지 틀 구성

**주의사항:**
- Toast는 우측 상단 3초 자동 해제
- `npm run dev` 실행 시 다른 dev 서버가 돌고 있어 `.next/dev/lock` 획득 실패 (3000 사용 중, 3001 사용 시도)

### 2026-01-26 | Codex

**완료한 작업:**
- Next.js 프로젝트 초기화 (TypeScript/Tailwind/ESLint/App Router)
- 디렉토리 구조 생성 (app/steps, components, public/assets, lib, hooks)
- JSON 데이터 6종 생성 (`/public/data`)
- `lib/types.ts` 및 `hooks/useWorkflow.ts` 생성
- zustand, lucide-react 설치

**다음 작업:**
- `npm run dev`로 로컬 실행 확인
- Phase 3 공통 레이아웃 및 컴포넌트 구현 시작

**주의사항:**
- create-next-app은 기존 파일 때문에 `/tmp`로 임시 이동 후 복원함

### 2026-01-26 | Claude Code → Codex

**완료한 작업:**
- `.context/` 폴더 및 공유 문서 생성
- 프로젝트 계획 수립

**다음 작업:**
Phase 1 - 프로젝트 초기 설정

**주의사항:**
1. 기획서 `/pdp-asset-generator-prompt.md` 반드시 참조
2. 디렉토리 구조는 기획서 2.2 섹션 따를 것
3. JSON 데이터는 기획서 섹션 3에 전체 스키마 있음

**Codex 실행 시 참고:**
```bash
# 프로젝트 초기화
npx create-next-app@latest . --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"

# 추가 패키지
npm install zustand lucide-react
```

---

## 이전 노트

(없음 - 첫 인수인계)
