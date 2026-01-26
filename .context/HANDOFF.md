# AI 간 인수인계 노트

---

## 최신 노트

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
