"use client";

import type { OutlineComponent } from "@/lib/types";

interface BirdEyeViewProps {
  components: OutlineComponent[];
  selectedId: string | null;
  onSelectComponent: (id: string) => void;
}

export default function BirdEyeView({
  components,
  selectedId,
  onSelectComponent,
}: BirdEyeViewProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3">
      <h2 className="text-xs font-semibold text-gray-600">버드아이뷰</h2>
      <div className="relative mt-3 rounded-lg bg-gray-100 p-2">
        <div className="space-y-2">
          {components.map((component) => (
            <button
              key={component.id}
              type="button"
              className={`flex h-6 w-full items-center justify-start rounded-md px-2 text-[10px] font-medium ${
                selectedId === component.id
                  ? "bg-blue-500 text-white"
                  : "bg-white text-gray-500"
              }`}
              onClick={() => onSelectComponent(component.id)}
            >
              {component.nameKo}
            </button>
          ))}
          {components.length === 0 && (
            <p className="text-xs text-gray-400">컴포넌트가 없습니다.</p>
          )}
        </div>
        <div className="pointer-events-none absolute left-2 top-10 h-12 w-[calc(100%-16px)] rounded border-2 border-blue-400" />
      </div>
    </div>
  );
}
