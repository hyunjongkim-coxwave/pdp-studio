# Gemini 작업 지시서 #001

**역할**: 컨텍스트 관리 + 검증
**우선순위**: 중간
**주기**: 각 Phase 완료 시점

---

## 작업 1: 구현 검증 체크리스트

Codex가 Phase 3 완료 후, 아래 항목 검증:

### 파일 존재 확인
```bash
# 확인할 파일 목록
ls -la components/layout/Header.tsx
ls -la components/layout/Stepper.tsx
ls -la components/layout/StepNavigation.tsx
ls -la components/layout/StepLayout.tsx
ls -la components/common/Button.tsx
ls -la components/common/Modal.tsx
ls -la components/common/ComponentBadge.tsx
ls -la components/common/Placeholder.tsx
ls -la components/common/ImageWithFallback.tsx
ls -la components/common/Toast.tsx
ls -la components/common/ToastContainer.tsx
ls -la hooks/useToast.ts
```

### 기능 검증
1. `npm run dev` 실행
2. `http://localhost:3000` 접속
3. Stepper 7단계 표시 확인
4. 레이아웃 구조 확인 (헤더, 스테퍼, 콘텐츠, 네비게이션)

---

## 작업 2: 기획서 vs 구현 일치 검증

기획서 `/pdp-asset-generator-prompt.md`와 실제 구현 비교:

### 색상 시스템 (섹션 6.1)
```
기획서 색상:
--primary: #2563eb (blue-600)
--success: #16a34a (green-600)
--warning: #eab308 (yellow-500)
--danger: #dc2626 (red-600)

ComponentBadge 색상:
--required: 빨강 (#dc2626)
--strongly_recommended: 파란색 (#2563eb)
--optional: 회색 (#6b7280)
```

→ 실제 구현된 색상과 일치하는지 확인

### Stepper 구조 (섹션 4.1)
- 7단계 라벨이 정확한지
- 현재 단계 하이라이트
- 완료 단계 체크마크
- 클릭 가능/불가 구분

---

## 작업 3: PROGRESS.md 상세화

현재 PROGRESS.md에 누락된 항목 추가:

```markdown
## Phase 3: 공통 레이아웃 및 컴포넌트

### 레이아웃
- [ ] `Header.tsx`
- [ ] `Stepper.tsx`
- [ ] `StepNavigation.tsx`
- [ ] `StepLayout.tsx`

### 공통 UI
- [ ] `Button.tsx`
- [ ] `Modal.tsx`
- [ ] `ComponentBadge.tsx`

### 플레이스홀더
- [ ] `Placeholder.tsx`
- [ ] `ImageWithFallback.tsx`

### Toast 시스템
- [ ] `Toast.tsx`
- [ ] `ToastContainer.tsx`
- [ ] `useToast.ts`
```

---

## 작업 4: JSON 데이터 검증

`/public/data/` 폴더의 JSON 파일들이 기획서 섹션 3의 스키마와 일치하는지 확인:

| 파일 | 기획서 섹션 | 확인 항목 |
|------|------------|----------|
| components.json | 3.1 | 15개 컴포넌트, id/name/name_ko/description |
| markets.json | 3.2 | 6개 리전, 10개 마켓, rules 배열 |
| scenarios.json | 3.3 | 3개 시나리오, 이미지 경로 |
| seo-checklist.json | 3.4 | 6개 항목, summary 포함 |
| geo-checklist.json | 3.5 | 5개 항목, summary 포함 |
| legal-risks.json | 3.6 | 3개 리스크, severity 레벨 |

---

## 작업 5: 이슈 리포트

발견된 문제점을 `.context/ISSUES.md` 파일로 생성:

```markdown
# 발견된 이슈

## 날짜: YYYY-MM-DD

### 이슈 #1
- **위치**: 파일 경로
- **문제**: 설명
- **심각도**: 높음/중간/낮음
- **제안**: 수정 방안
```

---

## 완료 후 업데이트

- [ ] `.context/PROGRESS.md` 상세화
- [ ] `.context/ISSUES.md` 생성 (이슈 있을 경우)
- [ ] `.context/HANDOFF.md`에 검증 결과 노트

---

## 참고

- 기획서: `/pdp-asset-generator-prompt.md`
- 컨텍스트: `/.context/`
