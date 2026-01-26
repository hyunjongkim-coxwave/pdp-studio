"use client";

import type { OutlineComponent, Scenario } from "@/lib/types";
import ImageWithFallback from "@/components/common/ImageWithFallback";

interface EditorCanvasProps {
  scenario: Scenario;
  components: OutlineComponent[];
  selectedId: string | null;
  onSelectComponent: (id: string) => void;
}

export default function EditorCanvas({
  scenario,
  components,
  selectedId,
  onSelectComponent,
}: EditorCanvasProps) {
  const finalImages =
    scenario.final_pdp_images && scenario.final_pdp_images.length > 0
      ? scenario.final_pdp_images
      : [scenario.final_pdp_image];

  const formatLabel = (path: string) => {
    const fileName = path.split("/").pop() ?? "";
    const base = fileName.replace(/\.[^/.]+$/, "");
    const trimmed = base.replace(/^\d+-\d+-/, "");
    return trimmed
      .replace(/[-_]+/g, " ")
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <div className="flex h-[520px] flex-col rounded-lg border border-gray-200 bg-white lg:h-[620px]">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          {finalImages.map((image, index) => (
            <div key={image} className="space-y-2">
              <p className="text-xs font-semibold text-gray-500">
                {index + 1}. {formatLabel(image)}
              </p>
              <ImageWithFallback
                src={image}
                alt={`${scenario.product.name} PDP`}
                fallbackType="pdp-full"
                status="generated"
                className="w-full rounded-md object-cover"
              />
            </div>
          ))}
        </div>
        <div className="mt-4 space-y-3">
          {components.map((component) => (
            <button
              key={component.id}
              type="button"
              className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${
                selectedId === component.id
                  ? "border-blue-500 bg-blue-50"
                  : "border-gray-200 hover:bg-gray-50"
              }`}
              onClick={() => onSelectComponent(component.id)}
            >
              {component.nameKo}
            </button>
          ))}
          {components.length === 0 && (
            <p className="text-sm text-gray-400">표시할 컴포넌트가 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
}
