import type { Component, Market, RequiredLevel } from "@/lib/types";

export interface MergedRequirement {
  componentId: string;
  componentName: string;
  componentNameKo: string;
  level: "required" | "strongly_recommended" | "optional";
  missingFromOriginal: boolean;
  order: number;
}

export interface MergeResult {
  required: MergedRequirement[];
  stronglyRecommended: MergedRequirement[];
  optional: MergedRequirement[];
  missingCount: number;
}

const levelPriority: Record<RequiredLevel, number> = {
  required: 3,
  strongly_recommended: 2,
  optional: 1,
};

export function mergeMarketRequirements(
  selectedMarkets: Market[],
  originalComponents: string[],
  componentsMaster: Component[]
): MergeResult {
  const allRules = new Map<string, { level: RequiredLevel; order: number }>();

  for (const market of selectedMarkets) {
    for (const rule of market.rules) {
      const existing = allRules.get(rule.component_id);
      if (!existing) {
        allRules.set(rule.component_id, {
          level: rule.required_level,
          order: rule.order,
        });
        continue;
      }

      const currentPriority = levelPriority[rule.required_level];
      const existingPriority = levelPriority[existing.level];

      if (currentPriority > existingPriority) {
        allRules.set(rule.component_id, {
          level: rule.required_level,
          order: rule.order,
        });
      } else if (currentPriority === existingPriority && rule.order < existing.order) {
        allRules.set(rule.component_id, {
          level: rule.required_level,
          order: rule.order,
        });
      }
    }
  }

  const result: MergeResult = {
    required: [],
    stronglyRecommended: [],
    optional: [],
    missingCount: 0,
  };

  for (const [componentId, { level, order }] of allRules) {
    const component = componentsMaster.find((item) => item.id === componentId);
    if (!component) {
      continue;
    }

    const missingFromOriginal = !originalComponents.includes(componentId);
    if (missingFromOriginal) {
      result.missingCount += 1;
    }

    const entry: MergedRequirement = {
      componentId,
      componentName: component.name,
      componentNameKo: component.name_ko,
      level,
      missingFromOriginal,
      order,
    };

    if (level === "required") {
      result.required.push(entry);
    } else if (level === "strongly_recommended") {
      result.stronglyRecommended.push(entry);
    } else {
      result.optional.push(entry);
    }
  }

  result.required.sort((a, b) => a.order - b.order);
  result.stronglyRecommended.sort((a, b) => a.order - b.order);
  result.optional.sort((a, b) => a.order - b.order);

  return result;
}
