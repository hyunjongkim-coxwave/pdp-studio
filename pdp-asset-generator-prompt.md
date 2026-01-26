# PDP Asset Generator - 데모 웹 개발 프롬프트

## 1. 프로젝트 개요

### 1.1 목적
D2C(Direct to Consumer) PDP(Product Detail Page) 에셋을 3rd Party 이커머스 플랫폼용으로 변환/생성하는 워크플로우를 시각적으로 시연하는 **데모 웹 애플리케이션**을 개발합니다.

### 1.2 핵심 목표
- **전체 워크플로우의 시각적 표현**: 7단계 프로세스를 사용자가 직접 체험
- **마켓별 컴포넌트 요구사항 시연**: 원본 Asset과 타겟 마켓 간의 갭 분석
- **데모용 목업**: 실제 백엔드 로직 없이, 준비된 데이터와 이미지로 플로우 시연

### 1.3 중요 제약사항
- **실제 AI 생성 로직 없음**: 모든 "생성" 결과는 사전 준비된 이미지/데이터
- **실제 이미지 에셋은 추후 제공**: 개발 시점에는 플레이스홀더 사용
- **기능 존재 표시**: 일부 기능은 UI만 보여주고 실제 동작은 시뮬레이션

---

## 2. 기술 스택

### 2.1 권장 스택
```
Frontend: Next.js 14+ (App Router) + TypeScript
Styling: Tailwind CSS
State: React Context 또는 Zustand (간단한 전역 상태)
Data: JSON 파일 (로컬, /public/data/)
Icons: Lucide React
```

### 2.2 디렉토리 구조
```
/app
  /page.tsx                    # 랜딩 또는 Step 1로 리다이렉트
  /steps
    /1-product/page.tsx        # Step 1: 제품/콘텐츠 지정
    /2-market/page.tsx         # Step 2: 3rd Party 지정
    /3-outline/page.tsx        # Step 3: 아웃라인 구성
    /4-editor/page.tsx         # Step 4: 콘텐츠 수정
    /5-seo-geo/page.tsx        # Step 5: SEO/GEO 검토
    /6-legal/page.tsx          # Step 6: 법무 검토
    /7-preview/page.tsx        # Step 7: Preview 및 업로드
/components
  /layout
    Stepper.tsx                # 상단 단계 표시 네비게이션
    Sidebar.tsx                # 사이드바 (필요시)
  /step1
    ProductSearch.tsx
    ProductPreview.tsx
    ContentTypeSelector.tsx
  /step2
    RegionSelector.tsx
    MarketSelector.tsx
    MarketRequirements.tsx
  /step3
    OutlineBuilder.tsx
    ComponentCard.tsx
    GapAnalysis.tsx
    PromptInput.tsx
  /step4
    EditorCanvas.tsx
    BirdEyeView.tsx
    AIChat.tsx
    VersionHistory.tsx
    EditorToolbar.tsx
  /step5
    SEOChecklist.tsx
    GEOChecklist.tsx
  /step6
    LegalRiskList.tsx
  /step7
    PreviewPanel.tsx
    CMSUploader.tsx
  /common
    Placeholder.tsx            # 이미지 플레이스홀더 컴포넌트
    ComponentBadge.tsx         # required/optional 뱃지
    Modal.tsx
    Button.tsx
/public
  /data
    components.json            # 컴포넌트 마스터 데이터
    markets.json               # 마켓별 규칙 데이터
    scenarios.json             # 시나리오별 데이터
    seo-checklist.json         # SEO 체크리스트 테스트 데이터
    geo-checklist.json         # GEO 체크리스트 테스트 데이터
    legal-risks.json           # 법무 리스크 테스트 데이터
  /assets
    /scenarios
      /scenario-01
        /original              # 원본 컴포넌트 이미지
        /generated             # 생성된 컴포넌트 이미지
        thumbnail.png
      /scenario-02
        ...
    /logos                     # 마켓 로고 (선택)
/lib
  types.ts                     # TypeScript 타입 정의
  utils.ts                     # 유틸리티 함수
  mergeRequirements.ts         # 마켓 요구사항 머지 로직
/hooks
  useScenario.ts               # 시나리오 상태 관리
  useWorkflow.ts               # 워크플로우 전역 상태
```

---

## 3. 데이터 구조

### 3.1 컴포넌트 마스터 (`/public/data/components.json`)
```json
{
  "components": [
    {
      "id": "hero",
      "name": "Hero",
      "name_ko": "히어로",
      "description": "대표 제품 이미지를 보여주는 메인 비주얼 섹션. 주로 정면 또는 대표 각도의 이미지와 한 줄 메시지로 구성."
    },
    {
      "id": "key_features",
      "name": "Key Features",
      "name_ko": "핵심 특징",
      "description": "제품의 핵심 USP를 3–8개 정도 아이콘/이미지+짧은 텍스트로 요약하는 섹션."
    },
    {
      "id": "detail_shots",
      "name": "Detail Shots",
      "name_ko": "상세 이미지",
      "description": "포트, 버튼, 마감, 측면/후면 등 제품 디테일을 여러 각도로 보여주는 이미지 섹션."
    },
    {
      "id": "lifestyle",
      "name": "Lifestyle / Usage",
      "name_ko": "라이프스타일",
      "description": "실제 사용 상황, 인테리어/환경 속에서 제품을 보여주는 연출 이미지 섹션."
    },
    {
      "id": "specs_table",
      "name": "Specs Table",
      "name_ko": "스펙 테이블",
      "description": "치수, 전력, 무게, 재질, 호환 규격 등 제품 스펙을 표/리스트 형태로 구조화하는 섹션."
    },
    {
      "id": "whats_in_box",
      "name": "What's in the Box",
      "name_ko": "구성품",
      "description": "본체, 리모컨, 케이블, 매뉴얼 등 패키지 구성품 전체를 이미지+리스트로 보여주는 섹션."
    },
    {
      "id": "how_to",
      "name": "How-to / Scenario",
      "name_ko": "사용 방법",
      "description": "설치·사용 방법, Before/After, 활용 시나리오를 단계별 또는 스토리 형태로 설명하는 섹션."
    },
    {
      "id": "reviews",
      "name": "Reviews Highlight",
      "name_ko": "구매 후기",
      "description": "대표 후기·평점을 발췌/요약해 보여주는 섹션."
    },
    {
      "id": "lineup",
      "name": "Lineup / Series",
      "name_ko": "라인업",
      "description": "같은 시리즈/라인업 내 다른 모델을 비교·소개하는 섹션."
    },
    {
      "id": "warranty",
      "name": "Warranty & Official Guarantee",
      "name_ko": "보증 정보",
      "description": "공식 보증 기간, 보증 제공자, AS/서비스센터 정보, 정품 인증 등을 안내하는 섹션."
    },
    {
      "id": "shipping",
      "name": "Shipping & Installation",
      "name_ko": "배송 및 설치",
      "description": "배송 옵션·리드타임, 설치 포함 여부, 설치 방식 등을 안내하는 섹션."
    },
    {
      "id": "legal",
      "name": "Legal & Safety",
      "name_ko": "법적 고지",
      "description": "에너지 효율, 인증(CE/KC 등), 법적 필수 문구, 경고·주의 사항 등 규제 관련 정보."
    },
    {
      "id": "faq",
      "name": "FAQ",
      "name_ko": "자주 묻는 질문",
      "description": "자주 묻는 질문과 답변을 Q&A 형식으로 정리한 섹션."
    },
    {
      "id": "brand_story",
      "name": "Brand Story",
      "name_ko": "브랜드 스토리",
      "description": "브랜드의 스토리, 철학, 디자인 콘셉트, 수상 이력 등을 소개하는 섹션."
    },
    {
      "id": "video",
      "name": "Video Block",
      "name_ko": "비디오",
      "description": "제품 소개/튜토리얼/언박싱 등 영상을 배치하는 섹션."
    }
  ]
}
```

### 3.2 마켓별 규칙 (`/public/data/markets.json`)
```json
{
  "regions": [
    { "id": "global", "name": "Global General" },
    { "id": "sea", "name": "Southeast Asia" },
    { "id": "eu", "name": "Europe" },
    { "id": "latam", "name": "Latin America" },
    { "id": "india", "name": "India" },
    { "id": "japan", "name": "Japan" }
  ],
  "markets": [
    {
      "id": "tiktok",
      "name": "TikTok Shop",
      "region": "global",
      "logo": "/assets/logos/tiktok.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "required", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "optional", "order": 4 },
        { "component_id": "specs_table", "required_level": "required", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "strongly_recommended", "order": 7 },
        { "component_id": "shipping", "required_level": "optional", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "lazada",
      "name": "Lazada",
      "region": "sea",
      "logo": "/assets/logos/lazada.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "required", "order": 2 },
        { "component_id": "detail_shots", "required_level": "required", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "strongly_recommended", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "strongly_recommended", "order": 7 },
        { "component_id": "shipping", "required_level": "optional", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "shopee",
      "name": "Shopee",
      "region": "sea",
      "logo": "/assets/logos/shopee.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "strongly_recommended", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "strongly_recommended", "order": 7 },
        { "component_id": "shipping", "required_level": "optional", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "mercado_libre",
      "name": "Mercado Libre",
      "region": "latam",
      "logo": "/assets/logos/mercado-libre.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "required", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "required", "order": 7 },
        { "component_id": "shipping", "required_level": "strongly_recommended", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "flipkart",
      "name": "Flipkart",
      "region": "india",
      "logo": "/assets/logos/flipkart.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "required", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "required", "order": 7 },
        { "component_id": "shipping", "required_level": "strongly_recommended", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "rakuten",
      "name": "Rakuten",
      "region": "japan",
      "logo": "/assets/logos/rakuten.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "required", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "required", "order": 7 },
        { "component_id": "shipping", "required_level": "strongly_recommended", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "nocnoc",
      "name": "Nocnoc",
      "region": "sea",
      "logo": "/assets/logos/nocnoc.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "strongly_recommended", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "strongly_recommended", "order": 7 },
        { "component_id": "shipping", "required_level": "strongly_recommended", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "makro",
      "name": "Makro Marketplace",
      "region": "sea",
      "logo": "/assets/logos/makro.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "strongly_recommended", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "strongly_recommended", "order": 7 },
        { "component_id": "shipping", "required_level": "strongly_recommended", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    },
    {
      "id": "ebay",
      "name": "eBay",
      "region": "global",
      "logo": "/assets/logos/ebay.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "required", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "strongly_recommended", "order": 7 },
        { "component_id": "shipping", "required_level": "strongly_recommended", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ],
      "regional_overrides": {
        "de": {
          "warranty": "required",
          "shipping": "strongly_recommended",
          "faq": "strongly_recommended"
        }
      }
    },
    {
      "id": "otto",
      "name": "OTTO",
      "region": "eu",
      "logo": "/assets/logos/otto.png",
      "rules": [
        { "component_id": "hero", "required_level": "required", "order": 1 },
        { "component_id": "key_features", "required_level": "strongly_recommended", "order": 2 },
        { "component_id": "detail_shots", "required_level": "strongly_recommended", "order": 3 },
        { "component_id": "lifestyle", "required_level": "strongly_recommended", "order": 4 },
        { "component_id": "specs_table", "required_level": "required", "order": 5 },
        { "component_id": "whats_in_box", "required_level": "strongly_recommended", "order": 6 },
        { "component_id": "warranty", "required_level": "required", "order": 7 },
        { "component_id": "shipping", "required_level": "strongly_recommended", "order": 8 },
        { "component_id": "faq", "required_level": "optional", "order": 9 },
        { "component_id": "legal", "required_level": "required", "order": 10 },
        { "component_id": "reviews", "required_level": "optional", "order": 11 },
        { "component_id": "lineup", "required_level": "optional", "order": 12 },
        { "component_id": "brand_story", "required_level": "optional", "order": 13 },
        { "component_id": "how_to", "required_level": "optional", "order": 7 },
        { "component_id": "video", "required_level": "optional", "order": 14 }
      ]
    }
  ]
}
```

### 3.3 시나리오 데이터 (`/public/data/scenarios.json`)
```json
{
  "scenarios": [
    {
      "id": "scenario-01",
      "product": {
        "sku": "SKU-DEMO-001",
        "name": "제품명 (추후 입력)",
        "category": "가전/전자",
        "thumbnail": "/assets/scenarios/scenario-01/thumbnail.png"
      },
      "original_components": ["reviews", "key_features", "lineup"],
      "original_pdp_image": "/assets/scenarios/scenario-01/original/pdp-full.png",
      "component_images": {
        "original": {
          "reviews": "/assets/scenarios/scenario-01/original/comp-reviews.png",
          "key_features": "/assets/scenarios/scenario-01/original/comp-usp.png",
          "lineup": "/assets/scenarios/scenario-01/original/comp-lineup.png"
        },
        "generated": {
          "warranty": "/assets/scenarios/scenario-01/generated/comp-warranty.png",
          "shipping": "/assets/scenarios/scenario-01/generated/comp-shipping.png",
          "faq": "/assets/scenarios/scenario-01/generated/comp-faq.png"
        }
      },
      "final_pdp_image": "/assets/scenarios/scenario-01/generated/pdp-final.png",
      "recommended_markets": ["ebay_de", "otto"]
    },
    {
      "id": "scenario-02",
      "product": {
        "sku": "SKU-DEMO-002",
        "name": "제품명 (추후 입력)",
        "category": "가전/전자",
        "thumbnail": "/assets/scenarios/scenario-02/thumbnail.png"
      },
      "original_components": ["hero", "specs_table"],
      "original_pdp_image": "/assets/scenarios/scenario-02/original/pdp-full.png",
      "component_images": {
        "original": {
          "hero": "/assets/scenarios/scenario-02/original/comp-hero.png",
          "specs_table": "/assets/scenarios/scenario-02/original/comp-specs.png"
        },
        "generated": {
          "key_features": "/assets/scenarios/scenario-02/generated/comp-key-features.png",
          "whats_in_box": "/assets/scenarios/scenario-02/generated/comp-whats-in-box.png",
          "legal": "/assets/scenarios/scenario-02/generated/comp-legal.png"
        }
      },
      "final_pdp_image": "/assets/scenarios/scenario-02/generated/pdp-final.png",
      "recommended_markets": ["lazada", "shopee"]
    },
    {
      "id": "scenario-03",
      "product": {
        "sku": "SKU-DEMO-003",
        "name": "제품명 (추후 입력)",
        "category": "가전/전자",
        "thumbnail": "/assets/scenarios/scenario-03/thumbnail.png"
      },
      "original_components": ["hero", "key_features"],
      "original_pdp_image": "/assets/scenarios/scenario-03/original/pdp-full.png",
      "component_images": {
        "original": {
          "hero": "/assets/scenarios/scenario-03/original/comp-hero.png",
          "key_features": "/assets/scenarios/scenario-03/original/comp-key-features.png"
        },
        "generated": {
          "specs_table": "/assets/scenarios/scenario-03/generated/comp-specs.png",
          "warranty": "/assets/scenarios/scenario-03/generated/comp-warranty.png",
          "shipping": "/assets/scenarios/scenario-03/generated/comp-shipping.png",
          "legal": "/assets/scenarios/scenario-03/generated/comp-legal.png",
          "faq": "/assets/scenarios/scenario-03/generated/comp-faq.png"
        }
      },
      "final_pdp_image": "/assets/scenarios/scenario-03/generated/pdp-final.png",
      "recommended_markets": ["all"]
    }
  ]
}
```

### 3.4 SEO 체크리스트 테스트 데이터 (`/public/data/seo-checklist.json`)
```json
{
  "checklist": [
    {
      "id": "meta_title",
      "name": "메타 타이틀",
      "description": "50-60자 이내, 주요 키워드 포함",
      "status": "pass",
      "current_value": "LG 스탠바이미 27인치 이동식 스마트 터치스크린",
      "recommendation": null
    },
    {
      "id": "meta_description",
      "name": "메타 디스크립션",
      "description": "150-160자 이내, 행동 유도 문구 포함",
      "status": "warning",
      "current_value": "LG 스탠바이미를 만나보세요.",
      "recommendation": "디스크립션이 너무 짧습니다. 제품 특징과 혜택을 추가하세요. 예: 'LG 스탠바이미 27인치 - 어디서나 즐기는 이동식 스마트 터치스크린. 넷플릭스, 유튜브 바로 시청. 3시간 배터리.'"
    },
    {
      "id": "h1_tag",
      "name": "H1 태그",
      "description": "페이지당 1개, 주요 키워드 포함",
      "status": "pass",
      "current_value": "LG 스탠바이미 StanbyME",
      "recommendation": null
    },
    {
      "id": "image_alt",
      "name": "이미지 Alt 텍스트",
      "description": "모든 이미지에 설명적 alt 텍스트",
      "status": "fail",
      "current_value": "3/8 이미지에 alt 텍스트 누락",
      "recommendation": "누락된 이미지에 alt 텍스트를 추가하세요: hero-image.png, detail-3.png, lifestyle-2.png"
    },
    {
      "id": "keyword_density",
      "name": "키워드 밀도",
      "description": "주요 키워드 1-2% 비율",
      "status": "pass",
      "current_value": "'스탠바이미' 1.4%, '이동식 모니터' 0.8%",
      "recommendation": null
    },
    {
      "id": "content_length",
      "name": "콘텐츠 길이",
      "description": "최소 300단어 이상",
      "status": "pass",
      "current_value": "542 단어",
      "recommendation": null
    }
  ],
  "summary": {
    "total": 6,
    "pass": 4,
    "warning": 1,
    "fail": 1,
    "score": 75
  }
}
```

### 3.5 GEO 체크리스트 테스트 데이터 (`/public/data/geo-checklist.json`)
```json
{
  "checklist": [
    {
      "id": "entity_mention",
      "name": "브랜드/제품 엔티티 명시",
      "description": "LLM이 인식할 수 있는 명확한 엔티티 정보",
      "status": "pass",
      "current_value": "LG Electronics, StanbyME, 스탠바이미 명시됨",
      "recommendation": null
    },
    {
      "id": "structured_specs",
      "name": "구조화된 스펙 정보",
      "description": "LLM이 파싱 가능한 형태의 스펙 테이블",
      "status": "pass",
      "current_value": "스펙 테이블 구조화 완료",
      "recommendation": null
    },
    {
      "id": "qa_format",
      "name": "Q&A 형식 콘텐츠",
      "description": "자연어 질문-답변 형태의 FAQ",
      "status": "warning",
      "current_value": "FAQ 섹션 있으나 3개 항목만 존재",
      "recommendation": "자주 검색되는 질문 5개 이상 추가 권장: '배터리 지속시간', '벽걸이 가능 여부', 'USB 연결 방법' 등"
    },
    {
      "id": "comparison_info",
      "name": "비교 정보",
      "description": "경쟁 제품 또는 시리즈 내 비교 정보",
      "status": "fail",
      "current_value": "비교 정보 없음",
      "recommendation": "스탠바이미 Go vs 스탠바이미 2세대 비교 테이블 추가"
    },
    {
      "id": "use_case_scenarios",
      "name": "사용 시나리오",
      "description": "구체적인 사용 상황 서술",
      "status": "pass",
      "current_value": "주방, 침실, 캠핑 시나리오 포함",
      "recommendation": null
    }
  ],
  "summary": {
    "total": 5,
    "pass": 3,
    "warning": 1,
    "fail": 1,
    "score": 70
  }
}
```

### 3.6 법무 리스크 테스트 데이터 (`/public/data/legal-risks.json`)
```json
{
  "risks": [
    {
      "id": "risk-01",
      "severity": "high",
      "original_text": "업계 최고의 화질을 자랑합니다",
      "issue": "최상급 표현 ('최고') 사용 - 입증 불가 시 과대광고",
      "recommendation": "프리미엄 화질을 제공합니다",
      "regulation": "표시광고법 제3조"
    },
    {
      "id": "risk-02",
      "severity": "medium",
      "original_text": "100% 안전한 제품",
      "issue": "절대적 안전성 주장 - 어떤 제품도 100% 안전 보장 불가",
      "recommendation": "안전 인증을 획득한 제품입니다 (KC 인증 번호: XXX)",
      "regulation": "전기용품안전관리법"
    },
    {
      "id": "risk-03",
      "severity": "low",
      "original_text": "경쟁사 대비 50% 더 선명한 화면",
      "issue": "비교 광고 시 구체적 근거 필요",
      "recommendation": "특정 테스트 조건과 비교 대상 명시 필요, 또는 문구 삭제 권장",
      "regulation": "표시광고법 시행령 제3조"
    }
  ],
  "summary": {
    "total": 3,
    "high": 1,
    "medium": 1,
    "low": 1
  }
}
```

---

## 4. 화면별 상세 스펙

### 4.1 공통 레이아웃

```
┌─────────────────────────────────────────────────────────────┐
│  Logo                              [사용자 메뉴]            │
├─────────────────────────────────────────────────────────────┤
│  ① ─── ② ─── ③ ─── ④ ─── ⑤ ─── ⑥ ─── ⑦                    │
│  제품   마켓   아웃    에디터  SEO/   법무   Preview        │
│  선택   선택   라인           GEO    검토                   │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│                     [메인 콘텐츠 영역]                       │
│                                                             │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  [이전]                                           [다음]    │
└─────────────────────────────────────────────────────────────┘
```

**Stepper 컴포넌트**:
- 현재 단계 하이라이트
- 완료된 단계는 체크마크
- 클릭으로 이전 단계 이동 가능 (단, 완료된 단계만)

---

### 4.2 Step 1: 제품/콘텐츠 지정

#### 화면 구성
```
┌─────────────────────────────────────────────────────────────┐
│ Step 1: 제품 및 콘텐츠 유형 선택                             │
├─────────────────────┬───────────────────────────────────────┤
│                     │                                       │
│  [카테고리 선택 ▼]  │     원본 D2C PDP 미리보기              │
│                     │  ┌─────────────────────────────────┐  │
│  🔍 제품명 검색     │  │                                 │  │
│  ┌───────────────┐  │  │   (선택된 제품의 원본 PDP       │  │
│  │               │  │  │    긴 이미지 스크롤 뷰)         │  │
│  └───────────────┘  │  │                                 │  │
│                     │  │                                 │  │
│  검색 결과:         │  └─────────────────────────────────┘  │
│  ┌───────────────┐  │                                       │
│  │ [썸네일] 제품1│  │  분석된 컴포넌트:                     │
│  │ SKU-001      │  │  ┌─────┐ ┌─────┐ ┌─────┐             │
│  └───────────────┘  │  │ USP │ │리뷰 │ │라인업│             │
│  ┌───────────────┐  │  └─────┘ └─────┘ └─────┘             │
│  │ [썸네일] 제품2│  │                                       │
│  │ SKU-002      │  │                                       │
│  └───────────────┘  │                                       │
│                     │                                       │
├─────────────────────┴───────────────────────────────────────┤
│ 생성 유형 선택                                               │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐        │
│ │   PDP    │ │   PLP    │ │  배너    │ │ 썸네일   │        │
│ │ ● 선택됨 │ │          │ │          │ │          │        │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘        │
└─────────────────────────────────────────────────────────────┘
```

#### 기능 상세
1. **카테고리 드롭다운**: 가전/전자 (데모에서는 고정)
2. **제품 검색**: 입력 시 시나리오 목록에서 필터링 (목업)
3. **제품 선택**: 클릭 시 오른쪽 미리보기 영역에 원본 PDP 표시
4. **분석된 컴포넌트**: 시나리오 데이터의 `original_components` 표시
5. **생성 유형**: PDP가 기본 선택, 나머지는 "준비 중" 표시

#### 플레이스홀더 처리
- 썸네일: 회색 박스 + "제품 이미지" 텍스트
- 원본 PDP: 회색 영역 + 컴포넌트 구분선 표시
- 각 컴포넌트: 라벨이 표시된 색상 블록

---

### 4.3 Step 2: 3rd Party 지정

#### 화면 구성
```
┌─────────────────────────────────────────────────────────────┐
│ Step 2: 타겟 마켓 선택                                       │
├─────────────────────┬───────────────────────────────────────┤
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
│  │ □ Shopee      │  │  │ • FAQ ⚠️ 원본에 없음            │  │
│  │ □ ...         │  │  ├─────────────────────────────────┤  │
│  └───────────────┘  │  │ 선택 (Optional)                 │  │
│                     │  │ • Lifestyle / Usage             │  │
│                     │  │ • ...                           │  │
│                     │  └─────────────────────────────────┘  │
│                     │                                       │
│                     │  ⚠️ 3개 컴포넌트 추가 생성 필요        │
└─────────────────────┴───────────────────────────────────────┘
```

#### 기능 상세
1. **리전 필터**: 선택 시 해당 리전의 마켓만 표시
2. **마켓 복수 선택**: 체크박스로 여러 마켓 선택 가능
3. **"All" 옵션**: 모든 마켓 선택 (Union 규칙 적용)
4. **요구사항 실시간 표시**: 마켓 선택 변경 시 우측 패널 업데이트
5. **갭 분석 표시**: 원본에 없는 컴포넌트에 경고 아이콘

#### 요구사항 머지 로직
```typescript
// lib/mergeRequirements.ts
function mergeMarketRequirements(marketIds: string[], originalComponents: string[]) {
  // 1. 선택된 마켓들의 규칙 수집
  // 2. 같은 컴포넌트의 required_level 중 가장 높은 것 선택
  //    (required > strongly_recommended > optional)
  // 3. order는 첫 번째 선택된 마켓 기준 (또는 평균)
  // 4. 원본에 없는 컴포넌트 표시
  return {
    required: [...],
    strongly_recommended: [...],
    optional: [...],
    missing_from_original: [...]
  };
}
```

---

### 4.4 Step 3: 아웃라인 구성

#### 화면 구성
```
┌─────────────────────────────────────────────────────────────┐
│ Step 3: PDP 아웃라인 구성                                    │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 컴포넌트 순서 (드래그로 변경 가능)                       │ │
│ │                                                         │ │
│ │ 1. ┌─────────────────────────────────────────────────┐ │ │
│ │    │ Hero                           [필수] [원본 있음]│ │ │
│ │    │ ┌─────────┐ 원본 이미지 사용                    │ │ │
│ │    │ │ [미리보기]│                                    │ │ │
│ │    │ └─────────┘                                     │ │ │
│ │    │ [프롬프트 입력] [키워드] [▼ 추가 옵션]          │ │ │
│ │    └─────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ 2. ┌─────────────────────────────────────────────────┐ │ │
│ │    │ Warranty                    [필수] [⚠️ 생성 필요]│ │ │
│ │    │ ┌─────────┐ 원본에 없음 - 새로 생성됩니다       │ │ │
│ │    │ │ [플레이스 │                                    │ │ │
│ │    │ │  홀더]   │                                    │ │ │
│ │    │ └─────────┘                                     │ │ │
│ │    │ [프롬프트 입력: 보증 기간, 조건 등 입력...]     │ │ │
│ │    │ [키워드 추가] [영상→GIF] [동적→정적]           │ │ │
│ │    └─────────────────────────────────────────────────┘ │ │
│ │                                                         │ │
│ │ [+ 컴포넌트 추가]                                       │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│                              [AI 생성하기 →]                │
└─────────────────────────────────────────────────────────────┘
```

#### 컴포넌트 카드 상세
```
┌─────────────────────────────────────────────────────────────┐
│ [드래그 핸들] Key Features              [필수] [원본 있음] [🗑]│
├─────────────────────────────────────────────────────────────┤
│ ┌──────────┐                                                │
│ │          │  상태: 원본 Asset에서 가져옴                    │
│ │ 미리보기  │                                                │
│ │ 이미지    │  💡 강조하고 싶은 내용이 있으면 입력하세요     │
│ │          │  ┌─────────────────────────────────────────┐   │
│ └──────────┘  │ 프롬프트 입력...                        │   │
│               └─────────────────────────────────────────┘   │
│                                                             │
│ 키워드: [에너지효율 ×] [터치스크린 ×] [+ 추가]              │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 추가 옵션                                         [펼침]│ │
│ │ ○ 영상을 GIF로 변환  [영상 URL 또는 파일 업로드]        │ │
│ │ ○ 동적→정적 변환     [이미지 n장 업로드] [프롬프트]     │ │
│ └─────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

#### "생성 필요" 컴포넌트 카드
```
┌─────────────────────────────────────────────────────────────┐
│ [드래그 핸들] FAQ                      [권장] [⚠️ 생성 필요] [🗑]│
├─────────────────────────────────────────────────────────────┤
│ ┌──────────┐                                                │
│ │   ⚠️     │  상태: 원본 Asset에 없음 - AI가 생성합니다     │
│ │ 생성     │                                                │
│ │ 예정     │  📝 어떤 내용을 포함할지 알려주세요            │
│ │          │  ┌─────────────────────────────────────────┐   │
│ └──────────┘  │ 배송, 설치, A/S, 반품 관련 FAQ 5개...   │   │
│               └─────────────────────────────────────────┘   │
│                                                             │
│ 참고 키워드: [무료배송 ×] [설치비용 ×] [+ 추가]             │
└─────────────────────────────────────────────────────────────┘
```

#### 기능 상세
1. **드래그 앤 드롭**: 컴포넌트 순서 변경
2. **컴포넌트 삭제**: 휴지통 아이콘 (필수 컴포넌트는 경고 후 삭제)
3. **컴포넌트 추가**: 마스터 목록에서 선택하여 추가
4. **프롬프트 입력**: 각 컴포넌트별 커스텀 지시사항
5. **키워드 태그**: 강조할 키워드 입력
6. **영상→GIF** (UI만): 버튼 클릭 시 "준비 중" 또는 목업 모달
7. **동적→정적** (UI만): 버튼 클릭 시 "준비 중" 또는 목업 모달

#### "AI 생성하기" 클릭 시
- 로딩 애니메이션 (2-3초)
- Step 4로 이동
- 시나리오 데이터의 `final_pdp_image` 및 generated 컴포넌트 표시

---

### 4.5 Step 4: 콘텐츠 수정 (에디터)

#### 화면 구성
```
┌─────────────────────────────────────────────────────────────────────────┐
│ Step 4: 콘텐츠 수정                                                     │
├───────────────┬─────────────────────────────────┬───────────────────────┤
│ 버드아이뷰    │        미리보기                  │    AI 어시스턴트      │
│ ┌───────────┐│  ┌─────────────────────────────┐ │  ┌─────────────────┐ │
│ │ [전체     ││  │                             │ │  │ 무엇을 도와     │ │
│ │  축소     ││  │   생성된 PDP 미리보기        │ │  │ 드릴까요?       │ │
│ │  썸네일]  ││  │   (스크롤 가능)              │ │  │                 │ │
│ │           ││  │                             │ │  │ [Hero 컴포넌트  │ │
│ │ ─────────││  │                             │ │  │  선택됨]        │ │
│ │ [현재     ││  │   클릭하면 해당 컴포넌트     │ │  │                 │ │
│ │  뷰포트] ││  │   선택됨                     │ │  │ > 이미지의 배경 │ │
│ │           ││  │                             │ │  │   색을 흰색으로 │ │
│ └───────────┘│  │                             │ │  │   변경해줘      │ │
│               │  │                             │ │  │                 │ │
│ 버전 히스토리 │  └─────────────────────────────┘ │  │ [전송]          │ │
│ ┌───────────┐│                                   │  └─────────────────┘ │
│ │ v3 현재   ││  에디터 툴바                      │                       │
│ │ v2 10분전 ││  [□ 도형] [T 텍스트] [↩ 실행취소]│                       │
│ │ v1 30분전 ││  [🖼 이미지] [레이어] [확대/축소] │                       │
│ └───────────┘│                                   │                       │
└───────────────┴─────────────────────────────────┴───────────────────────┘
```

#### 기능 상세 (대부분 UI 시연용)

1. **버드아이뷰**
   - 전체 PDP를 축소하여 표시
   - 현재 보고 있는 영역 표시 (뷰포트 박스)
   - 클릭으로 해당 위치로 이동

2. **미리보기 패널**
   - 생성된 PDP 이미지 표시 (시나리오의 `final_pdp_image`)
   - 컴포넌트 영역 클릭 시 선택 상태 표시 (테두리 하이라이트)
   - 스크롤 가능

3. **AI 어시스턴트 채팅** (UI만)
   - 컴포넌트 선택 표시
   - 채팅 입력창
   - 미리 정의된 응답 표시 (목업)
   - 실제 AI 연동 없음

4. **버전 히스토리** (UI만)
   - 버전 목록 표시
   - 클릭 시 "해당 버전으로 되돌리시겠습니까?" 확인
   - 실제 버전 관리 없음, 같은 이미지 표시

5. **에디터 툴바** (UI만)
   - 버튼 클릭 시 "준비 중" 토스트 메시지
   - 또는 간단한 오버레이 UI만 표시

---

### 4.6 Step 5: SEO/GEO 검토

#### 화면 구성
```
┌─────────────────────────────────────────────────────────────┐
│ Step 5: SEO/GEO 검토                                        │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [SEO 탭]  [GEO 탭]                                      │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ SEO 점수: 75/100  ████████████░░░░                         │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ ✅ 메타 타이틀                                    [Pass]│ │
│ │    "LG 스탠바이미 27인치 이동식 스마트 터치스크린"      │ │
│ ├─────────────────────────────────────────────────────────┤ │
│ │ ⚠️ 메타 디스크립션                              [Warning]│ │
│ │    현재: "LG 스탠바이미를 만나보세요."                  │ │
│ │    💡 권장: 디스크립션이 너무 짧습니다...              │ │
│ │    [자동 수정] [직접 수정]                              │ │
│ ├─────────────────────────────────────────────────────────┤ │
│ │ ❌ 이미지 Alt 텍스트                              [Fail]│ │
│ │    3/8 이미지에 alt 텍스트 누락                        │ │
│ │    💡 권장: 누락된 이미지에 alt 텍스트를 추가하세요    │ │
│ │    [자동 수정] [직접 수정]                              │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ※ 이 검토 결과는 테스트 데이터입니다                        │
└─────────────────────────────────────────────────────────────┘
```

#### 기능 상세
1. **탭 전환**: SEO / GEO
2. **점수 표시**: JSON 데이터의 summary.score
3. **체크리스트**: JSON 데이터 순회하며 표시
4. **상태별 스타일**: Pass(초록), Warning(노랑), Fail(빨강)
5. **자동 수정 버튼**: 클릭 시 "수정되었습니다" 토스트 (실제 변경 없음)
6. **직접 수정 버튼**: 모달 열림 → 텍스트 편집 UI (저장해도 실제 변경 없음)

---

### 4.7 Step 6: 법무 검토

#### 화면 구성
```
┌─────────────────────────────────────────────────────────────┐
│ Step 6: 법무 검토                                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ 발견된 리스크: 3건                                          │
│ 🔴 높음: 1  🟡 중간: 1  🟢 낮음: 1                          │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🔴 높음                                                 │ │
│ │                                                         │ │
│ │ 원문: "업계 최고의 화질을 자랑합니다"                   │ │
│ │                                                         │ │
│ │ 문제: 최상급 표현 ('최고') 사용 - 입증 불가 시 과대광고 │ │
│ │ 관련 법규: 표시광고법 제3조                             │ │
│ │                                                         │ │
│ │ 💡 수정 제안: "프리미엄 화질을 제공합니다"              │ │
│ │                                                         │ │
│ │ [제안대로 수정] [직접 수정] [무시]                      │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ 🟡 중간                                                 │ │
│ │ ...                                                     │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ※ 이 검토 결과는 테스트 데이터입니다                        │
└─────────────────────────────────────────────────────────────┘
```

#### 기능 상세
1. **리스크 요약**: 심각도별 개수 표시
2. **리스크 카드**: severity별 정렬 (높음 → 낮음)
3. **제안대로 수정**: 클릭 시 "수정되었습니다" 토스트
4. **직접 수정**: 텍스트 편집 모달
5. **무시**: 해당 항목 회색 처리

---

### 4.8 Step 7: Preview 및 업로드

#### 화면 구성
```
┌─────────────────────────────────────────────────────────────┐
│ Step 7: Preview 및 업로드                                   │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [최종 Preview 탭] [CMS 등록 정보 탭]                    │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 최종 미리보기                                               │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │                                                         │ │
│ │             [생성된 최종 PDP 이미지]                    │ │
│ │                                                         │ │
│ │                                                         │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 공유 및 내보내기                                            │
│ [🔗 링크 복사] [📧 이메일 공유] [⬇️ 이미지 다운로드]       │
│                                                             │
│ 타겟 마켓 업로드                                            │
│ ┌────────────┐ ┌────────────┐                              │
│ │ eBay DE    │ │ OTTO       │                              │
│ │ [업로드]   │ │ [업로드]   │                              │
│ └────────────┘ └────────────┘                              │
│                                                             │
│ ※ 업로드 기능은 데모에서 시뮬레이션됩니다                   │
└─────────────────────────────────────────────────────────────┘
```

#### CMS 등록 정보 탭
```
┌─────────────────────────────────────────────────────────────┐
│ CMS 등록 정보 (AI 생성)                                     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ 제목                                                        │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ LG StanbyME 27" Portable Smart Touch Screen            │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 설명                                                        │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Experience ultimate flexibility with the LG StanbyME...│ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 카테고리                                                    │
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ Electronics > TVs & Monitors > Portable Displays       │ │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ 태그                                                        │
│ [LG] [StanbyME] [Portable Monitor] [Touch Screen] [+추가] │
│                                                             │
│ [CMS 정보 복사] [CSV 내보내기]                              │
└─────────────────────────────────────────────────────────────┘
```

#### 기능 상세
1. **최종 미리보기**: 시나리오의 `final_pdp_image` 표시
2. **공유 기능**:
   - 링크 복사: "클립보드에 복사되었습니다" 토스트 (실제 공유 URL 없음)
   - 이메일 공유: "준비 중" 또는 mailto: 링크
   - 이미지 다운로드: 실제 이미지 다운로드 가능하도록 구현
3. **마켓 업로드**: 클릭 시 로딩 → "업로드 완료" 토스트 (시뮬레이션)
4. **CMS 정보**: JSON 데이터로 미리 정의된 내용 표시
5. **AI 모니터링**: "준비 중" 표시 또는 간단한 대시보드 UI

---

## 5. 플레이스홀더 처리 가이드

### 5.1 이미지 플레이스홀더 컴포넌트

```tsx
// components/common/Placeholder.tsx
interface PlaceholderProps {
  type: 'thumbnail' | 'pdp-full' | 'component';
  componentName?: string;
  status?: 'original' | 'generated' | 'missing';
  width?: number;
  height?: number;
}

export function Placeholder({ type, componentName, status, width, height }: PlaceholderProps) {
  // 회색 배경 + 라벨 + 아이콘으로 구성
  // status에 따라 색상 구분:
  // - original: 파란색 테두리
  // - generated: 초록색 테두리
  // - missing: 주황색 테두리 + 경고 아이콘
}
```

### 5.2 이미지 로딩 전략

```tsx
// 실제 이미지가 있으면 표시, 없으면 플레이스홀더
function ImageWithFallback({ src, alt, ...props }) {
  const [error, setError] = useState(false);
  
  if (error || !src) {
    return <Placeholder {...props} />;
  }
  
  return (
    <img 
      src={src} 
      alt={alt} 
      onError={() => setError(true)}
      {...props}
    />
  );
}
```

### 5.3 데이터 교체 가이드

나중에 실제 이미지를 받으면:

1. `/public/assets/scenarios/scenario-XX/` 폴더에 이미지 저장
2. `/public/data/scenarios.json` 수정:
   ```json
   {
     "product": {
       "name": "실제 제품명",
       "thumbnail": "/assets/scenarios/scenario-01/thumbnail.png"
     },
     "component_images": {
       "original": {
         "reviews": "/assets/scenarios/scenario-01/original/comp-reviews.png"
       }
     }
   }
   ```
3. 앱 새로고침 → 자동으로 실제 이미지 표시

---

## 6. UI/UX 가이드

### 6.1 색상 시스템
```css
/* 주요 색상 */
--primary: #2563eb;        /* 파란색 - 주요 액션 */
--success: #16a34a;        /* 초록 - Pass, 완료 */
--warning: #eab308;        /* 노랑 - Warning */
--danger: #dc2626;         /* 빨강 - Fail, 에러 */
--muted: #6b7280;          /* 회색 - 비활성 */

/* required_level 뱃지 색상 */
--required: #dc2626;               /* 빨강 */
--strongly-recommended: #2563eb;   /* 파란색 */
--optional: #6b7280;               /* 회색 */

/* 컴포넌트 상태 색상 */
--status-original: #2563eb;    /* 파란색 - 원본에서 가져옴 */
--status-generated: #16a34a;   /* 초록 - AI 생성 */
--status-missing: #f97316;     /* 주황 - 생성 필요 */
```

### 6.2 반응형 브레이크포인트
```css
/* 데모 목적상 데스크탑 우선 */
--breakpoint-lg: 1024px;
--breakpoint-xl: 1280px;

/* 최소 지원 너비: 1024px */
```

### 6.3 애니메이션
```css
/* 페이지 전환 */
.page-enter { opacity: 0; transform: translateX(20px); }
.page-enter-active { opacity: 1; transform: translateX(0); transition: 0.3s; }

/* 로딩 */
.loading-spinner { animation: spin 1s linear infinite; }

/* 토스트 */
.toast-enter { opacity: 0; transform: translateY(-10px); }
.toast-enter-active { opacity: 1; transform: translateY(0); transition: 0.2s; }
```

---

## 7. 개발 우선순위

### Phase 1 (MVP - 핵심 플로우)
1. 프로젝트 세팅 (Next.js + Tailwind)
2. 공통 레이아웃 + Stepper
3. JSON 데이터 파일 생성
4. Step 1: 제품 선택 (시나리오 선택)
5. Step 2: 마켓 선택 + 요구사항 표시
6. Step 3: 아웃라인 구성 + 갭 분석
7. 플레이스홀더 시스템

### Phase 2 (완성도)
1. Step 4: 에디터 화면 (UI만)
2. Step 5: SEO/GEO 체크리스트
3. Step 6: 법무 검토
4. Step 7: Preview + 업로드

### Phase 3 (폴리싱)
1. 애니메이션/트랜지션
2. 토스트 메시지 시스템
3. 로딩 상태 처리
4. 반응형 조정

---

## 8. 개발 시 참고사항

### 8.1 "실제 동작하지 않음" 표시가 필요한 기능들
- 영상→GIF 변환: 모달에 "Coming Soon" 표시
- 동적→정적 변환: 모달에 "Coming Soon" 표시  
- AI 채팅: 미리 정의된 응답만 표시
- 버전 관리: 같은 이미지로 시뮬레이션
- CMS 업로드: 로딩 후 "완료" 토스트
- 자동 수정 기능: 토스트만 표시

### 8.2 시나리오 전환
- Step 1에서 다른 SKU 선택 시 전체 워크플로우 리셋
- 전역 상태로 현재 시나리오 ID 관리
- 각 Step에서 해당 시나리오 데이터 참조

### 8.3 데모 시 팁
- 시나리오 1로 전체 플로우 시연
- Step 2에서 마켓 변경하면 요구사항 실시간 변화 보여주기
- Step 3에서 "생성 필요" 컴포넌트 강조
- Step 4-6은 빠르게 넘기고 결과 위주로 설명
- Step 7에서 최종 결과물과 CMS 정보 강조

---

## 9. 체크리스트

### 개발 완료 체크리스트
- [ ] 프로젝트 초기 세팅
- [ ] JSON 데이터 파일 생성
- [ ] 공통 레이아웃 + Stepper
- [ ] Placeholder 컴포넌트
- [ ] Step 1 화면
- [ ] Step 2 화면 + 요구사항 머지 로직
- [ ] Step 3 화면 + 컴포넌트 카드
- [ ] Step 4 화면 (UI)
- [ ] Step 5 화면
- [ ] Step 6 화면
- [ ] Step 7 화면
- [ ] 토스트 시스템
- [ ] 로딩 상태
- [ ] 전체 플로우 테스트

### 이미지 교체 체크리스트 (나중에)
- [ ] scenario-01 이미지 교체
- [ ] scenario-02 이미지 교체
- [ ] scenario-03 이미지 교체
- [ ] scenarios.json 업데이트
- [ ] 제품명/SKU 업데이트
