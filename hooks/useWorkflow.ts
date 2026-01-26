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
