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
  original_pdp_images?: string[];
  component_images: {
    original: Record<string, string>;
    generated: Record<string, string>;
  };
  final_pdp_image: string;
  final_pdp_images?: string[];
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
  id: string;
  name: string;
  nameKo: string;
  level: 'required' | 'strongly_recommended' | 'optional';
  status: 'original' | 'generated' | 'missing';
  order: number;
  prompt: string;
  keywords: string[];
  imageUrl?: string;
}

export interface WorkflowState {
  currentStep: number;
  selectedScenario: Scenario | null;
  selectedMarkets: Market[];
  outlineComponents: OutlineComponent[];
}
