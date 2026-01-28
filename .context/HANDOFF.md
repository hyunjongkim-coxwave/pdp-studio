# AI 간 인수인계 노트

---

## 최신 노트

### 2026-01-28 | Claude Code

**완료한 작업(상세):**
- Step 1: 검색 전 결과 숨김, 미리보기 높이 1.5배 확대 (520px → 780px)
- Step 2: 리전/국가/마켓 상단 가로 배치, 요구사항 3열 카드 + 설명 표시
- Step 3: 이미지 60% 비율, 핵심특징 5개로 확장 (scenario-04의 1-3~1-7 이미지 사용)
- Step 4: 전면 리디자인 - ProductHTMLView (ebay-deutch 이미지), AIChat (3초 로딩 후 브리핑), 콘텐츠 높이 1000px, 법적 고지 섹션 추가
- Step 5/6: HTML 뷰 + 코드 토글 버튼, 좌우 영역 1000px, 우측 스크롤 제거
- Step 7: HTML 뷰 1000px, 타겟 마켓 업로드 영역 강조 (그라데이션 배경, 큰 버튼, 설명 추가)
- 불필요한 컴포넌트 삭제 (BirdEyeView, EditorToolbar, VersionHistory, EditorCanvas)
- ebay-deutch 폴더를 public/으로 복사하여 이미지 로딩 문제 해결

**삭제한 파일/폴더:**
- `/Amazon-17inch-gram-pro/` (public에 복사됨)
- `/ebay-deutch/` (public에 복사됨)
- `CODEX_TASK_*.md`, `GEMINI_TASK_*.md` (완료된 태스크)
- `components/step4/BirdEyeView.tsx`
- `components/step4/EditorToolbar.tsx`
- `components/step4/VersionHistory.tsx`
- `components/step4/EditorCanvas.tsx`
- `components/step7/PreviewPanel.tsx`
- `components/step7/CMSUploader.tsx`
- 불필요한 SVG 파일들 (file.svg, vercel.svg, next.svg, globe.svg)

**다음 작업:**
- 전체 플로우 테스트 (Step 1~7)
- 반응형 레이아웃 조정 (필요시)

**주의사항:**
- Step 4 AI 어시스턴트는 3초 로딩 후 미리 정의된 응답 랜덤 표시
- ProductHTMLView는 LG gram Pro 콘텐츠 + 법적 고지 포함
- Step 7 업로드 버튼은 목업 (실제 업로드 없음)

---

## 이전 노트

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

### 2026-01-26 | Codex (초기 구현)

- Phase 1-5 완료: Next.js 프로젝트 설정, JSON 데이터 생성, 공통 컴포넌트, Step 1-7 UI 구현
- Zustand 상태 관리, Toast 시스템, 시나리오 데이터 로딩 구현
