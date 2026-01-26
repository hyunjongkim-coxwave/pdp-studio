# Codex 작업 지시서 #002

**작업**: Phase 3 - 공통 레이아웃 및 컴포넌트
**우선순위**: 높음
**참조**: 기획서 섹션 4.1 (공통 레이아웃), 섹션 5 (플레이스홀더), 섹션 6 (UI/UX 가이드)

---

## 작업 1: 메인 레이아웃

`/app/layout.tsx` 수정 및 `/components/layout/` 구현

### 레이아웃 구조 (기획서 4.1)
```
┌─────────────────────────────────────────────────────────────┐
│  Logo                              [사용자 메뉴]            │
├─────────────────────────────────────────────────────────────┤
│  ① ─── ② ─── ③ ─── ④ ─── ⑤ ─── ⑥ ─── ⑦                    │
│  제품   마켓   아웃    에디터  SEO/   법무   Preview        │
│  선택   선택   라인           GEO    검토                   │
├─────────────────────────────────────────────────────────────┤
│                     [메인 콘텐츠 영역]                       │
├─────────────────────────────────────────────────────────────┤
│  [이전]                                           [다음]    │
└─────────────────────────────────────────────────────────────┘
```

### 파일 생성

**`/components/layout/Header.tsx`**
- 로고 (텍스트: "PDP Asset Generator")
- 우측 사용자 메뉴 (아이콘만, 기능 없음)

**`/components/layout/Stepper.tsx`**
- 7단계 표시
- Props: `currentStep: number`, `completedSteps: number[]`
- 현재 단계 하이라이트 (파란색)
- 완료된 단계 체크마크 + 클릭 가능
- 미완료 단계는 회색, 클릭 불가

```typescript
const steps = [
  { number: 1, label: '제품 선택', path: '/steps/1-product' },
  { number: 2, label: '마켓 선택', path: '/steps/2-market' },
  { number: 3, label: '아웃라인', path: '/steps/3-outline' },
  { number: 4, label: '에디터', path: '/steps/4-editor' },
  { number: 5, label: 'SEO/GEO', path: '/steps/5-seo-geo' },
  { number: 6, label: '법무 검토', path: '/steps/6-legal' },
  { number: 7, label: 'Preview', path: '/steps/7-preview' },
];
```

**`/components/layout/StepNavigation.tsx`**
- 하단 [이전] [다음] 버튼
- Props: `onPrev`, `onNext`, `canPrev`, `canNext`, `nextLabel?`

**`/components/layout/StepLayout.tsx`**
- Header + Stepper + children + StepNavigation 조합
- 각 Step 페이지에서 사용

---

## 작업 2: 공통 UI 컴포넌트

### `/components/common/Button.tsx`
```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'ghost';
  size: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}
```

색상 (기획서 6.1):
- primary: `bg-blue-600 hover:bg-blue-700 text-white`
- secondary: `bg-gray-200 hover:bg-gray-300 text-gray-800`
- ghost: `bg-transparent hover:bg-gray-100`

### `/components/common/Modal.tsx`
```typescript
interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}
```
- 배경 오버레이 (반투명 검정)
- 중앙 정렬 모달 박스
- 닫기 버튼 (X)

### `/components/common/ComponentBadge.tsx`
```typescript
interface ComponentBadgeProps {
  level: 'required' | 'strongly_recommended' | 'optional';
}
```

색상 (기획서 6.1):
- required: `bg-red-100 text-red-700 border-red-300`
- strongly_recommended: `bg-blue-100 text-blue-700 border-blue-300`
- optional: `bg-gray-100 text-gray-600 border-gray-300`

라벨:
- required → "필수"
- strongly_recommended → "권장"
- optional → "선택"

---

## 작업 3: Placeholder 컴포넌트

**`/components/common/Placeholder.tsx`** (기획서 5.1)

```typescript
interface PlaceholderProps {
  type: 'thumbnail' | 'pdp-full' | 'component';
  componentName?: string;
  status?: 'original' | 'generated' | 'missing';
  width?: number | string;
  height?: number | string;
  className?: string;
}
```

스타일:
- 기본: 회색 배경 (`bg-gray-200`) + 라벨 + 아이콘
- status별 테두리:
  - original: `border-blue-500` (파란색)
  - generated: `border-green-500` (초록색)
  - missing: `border-orange-500` (주황색) + 경고 아이콘

표시 내용:
- thumbnail: 이미지 아이콘 + "제품 이미지"
- pdp-full: "원본 PDP" 또는 "생성된 PDP"
- component: `componentName` 표시

**`/components/common/ImageWithFallback.tsx`** (기획서 5.2)
```typescript
interface ImageWithFallbackProps {
  src: string;
  alt: string;
  fallbackType?: 'thumbnail' | 'pdp-full' | 'component';
  componentName?: string;
  status?: 'original' | 'generated' | 'missing';
  // ... 나머지 img props
}
```
- 이미지 로드 실패 시 Placeholder로 대체

---

## 작업 4: Toast 시스템

**`/components/common/Toast.tsx`**
```typescript
interface ToastProps {
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  isVisible: boolean;
}
```

**`/hooks/useToast.ts`**
```typescript
interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface ToastStore {
  toasts: Toast[];
  addToast: (message: string, type: Toast['type']) => void;
  removeToast: (id: string) => void;
}
```

- Zustand로 전역 관리
- 우측 상단에 스택으로 표시
- 3초 후 자동 사라짐
- 애니메이션: fade in/out

**`/components/common/ToastContainer.tsx`**
- layout.tsx에 추가
- 모든 toast 렌더링

---

## 색상 참조 (기획서 6.1)

```css
/* Tailwind 클래스 매핑 */
--primary: blue-600
--success: green-600
--warning: yellow-500
--danger: red-600
--muted: gray-500
```

---

## 완료 후 체크리스트

- [ ] `npm run dev` 정상 실행
- [ ] Stepper가 7단계 모두 표시
- [ ] Step 1 페이지에서 레이아웃 확인
- [ ] Placeholder 컴포넌트 3가지 타입 테스트
- [ ] Toast 동작 확인
- [ ] `.context/PROGRESS.md` 업데이트
- [ ] `.context/HANDOFF.md` 업데이트

---

## 참고

- 기획서: `/pdp-asset-generator-prompt.md`
- 타입 정의: `/lib/types.ts`
- 아이콘: `lucide-react` 사용 (예: `import { Check, Image, AlertTriangle } from 'lucide-react'`)
