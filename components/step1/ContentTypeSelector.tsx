"use client";

interface ContentTypeSelectorProps {
  selectedType: string;
  onSelectType: (type: string) => void;
}

const contentTypes = [
  { id: "pdp", label: "PDP", enabled: true },
  { id: "plp", label: "PLP", enabled: false },
  { id: "banner", label: "배너", enabled: false },
  { id: "thumbnail", label: "썸네일", enabled: false },
];

export default function ContentTypeSelector({
  selectedType,
  onSelectType,
}: ContentTypeSelectorProps) {
  return (
    <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4">
      <p className="text-sm font-semibold text-gray-800">생성 유형 선택</p>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {contentTypes.map((type) => {
          const isSelected = selectedType === type.id;
          const isEnabled = type.enabled;
          return (
            <button
              key={type.id}
              type="button"
              className={`flex flex-col items-center justify-center gap-1 rounded-lg border px-3 py-4 text-sm font-medium transition-colors ${
                isSelected
                  ? "border-blue-600 bg-blue-50 text-blue-700"
                  : "border-gray-200 text-gray-700"
              } ${isEnabled ? "hover:bg-gray-50" : "cursor-not-allowed opacity-50"}`}
              onClick={() => isEnabled && onSelectType(type.id)}
              disabled={!isEnabled}
            >
              <span>{type.label}</span>
              {!isEnabled && <span className="text-xs text-gray-500">준비 중</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}
