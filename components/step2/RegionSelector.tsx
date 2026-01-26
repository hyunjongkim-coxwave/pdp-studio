"use client";

import type { Region } from "@/lib/types";

interface RegionSelectorProps {
  regions: Region[];
  selectedRegion: string | null;
  onSelectRegion: (regionId: string | null) => void;
}

export default function RegionSelector({
  regions,
  selectedRegion,
  onSelectRegion,
}: RegionSelectorProps) {
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <p className="text-sm font-semibold text-gray-800">리전 선택</p>
      <div className="mt-4 space-y-2">
        <label
          className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${
            selectedRegion === null
              ? "border-blue-500 bg-blue-50"
              : "border-transparent hover:bg-gray-50"
          }`}
        >
          <input
            type="radio"
            name="region"
            checked={selectedRegion === null}
            onChange={() => onSelectRegion(null)}
          />
          전체
        </label>
        {regions.map((region) => (
          <label
            key={region.id}
            className={`flex cursor-pointer items-center gap-2 rounded-md border px-3 py-2 text-sm ${
              selectedRegion === region.id
                ? "border-blue-500 bg-blue-50"
                : "border-transparent hover:bg-gray-50"
            }`}
          >
            <input
              type="radio"
              name="region"
              checked={selectedRegion === region.id}
              onChange={() => onSelectRegion(region.id)}
            />
            {region.name}
          </label>
        ))}
      </div>
    </div>
  );
}
