"use client";

import type { OutlineComponent } from "@/lib/types";
import ComponentCard from "@/components/step3/ComponentCard";

interface OutlineBuilderProps {
  components: OutlineComponent[];
  onReorder: (components: OutlineComponent[]) => void;
  onUpdateComponent: (id: string, updates: Partial<OutlineComponent>) => void;
  onRemoveComponent: (id: string) => void;
  onAddComponent: () => void;
}

export default function OutlineBuilder({
  components,
  onReorder,
  onUpdateComponent,
  onRemoveComponent,
  onAddComponent,
}: OutlineBuilderProps) {
  const moveUp = (index: number) => {
    if (index === 0) {
      return;
    }
    const newList = [...components];
    [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
    onReorder(newList);
  };

  const moveDown = (index: number) => {
    if (index === components.length - 1) {
      return;
    }
    const newList = [...components];
    [newList[index], newList[index + 1]] = [newList[index + 1], newList[index]];
    onReorder(newList);
  };

  return (
    <div className="space-y-4">
      {components.map((component, index) => (
        <ComponentCard
          key={component.id}
          component={component}
          index={index}
          onUpdatePrompt={(id, prompt) => onUpdateComponent(id, { prompt })}
          onUpdateKeywords={(id, keywords) => onUpdateComponent(id, { keywords })}
          onRemove={onRemoveComponent}
          onMoveUp={() => moveUp(index)}
          onMoveDown={() => moveDown(index)}
          canMoveUp={index > 0}
          canMoveDown={index < components.length - 1}
        />
      ))}
      <button
        type="button"
        className="w-full rounded-lg border-2 border-dashed border-gray-300 p-4 text-sm text-gray-500 hover:border-gray-400 hover:text-gray-700"
        onClick={onAddComponent}
      >
        + 컴포넌트 추가
      </button>
    </div>
  );
}
