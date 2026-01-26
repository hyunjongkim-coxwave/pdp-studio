"use client";

import type { Region } from "@/lib/types";

interface RegionSelectorProps {
  regions: Region[];
  selectedRegion: string | null;
  onSelectRegion: (regionId: string | null) => void;
  selectedCountry: string | null;
  onSelectCountry: (countryCode: string | null) => void;
}

export default function RegionSelector({
  regions,
  selectedRegion,
  onSelectRegion,
  selectedCountry,
  onSelectCountry,
}: RegionSelectorProps) {
  const regionCountries: Record<
    string,
    { code: string; name: string; flag: string }[]
  > = {
    global: [
      { code: "US", name: "United States", flag: "🇺🇸" },
      { code: "UK", name: "United Kingdom", flag: "🇬🇧" },
      { code: "CA", name: "Canada", flag: "🇨🇦" },
      { code: "AU", name: "Australia", flag: "🇦🇺" },
      { code: "SG", name: "Singapore", flag: "🇸🇬" },
      { code: "AE", name: "UAE", flag: "🇦🇪" },
      { code: "KR", name: "South Korea", flag: "🇰🇷" },
      { code: "JP", name: "Japan", flag: "🇯🇵" },
      { code: "DE", name: "Germany", flag: "🇩🇪" },
      { code: "FR", name: "France", flag: "🇫🇷" },
    ],
    sea: [
      { code: "ID", name: "Indonesia", flag: "🇮🇩" },
      { code: "TH", name: "Thailand", flag: "🇹🇭" },
      { code: "VN", name: "Vietnam", flag: "🇻🇳" },
      { code: "PH", name: "Philippines", flag: "🇵🇭" },
      { code: "MY", name: "Malaysia", flag: "🇲🇾" },
      { code: "SG", name: "Singapore", flag: "🇸🇬" },
      { code: "KH", name: "Cambodia", flag: "🇰🇭" },
      { code: "LA", name: "Laos", flag: "🇱🇦" },
      { code: "MM", name: "Myanmar", flag: "🇲🇲" },
      { code: "BN", name: "Brunei", flag: "🇧🇳" },
    ],
    eu: [
      { code: "DE", name: "Germany", flag: "🇩🇪" },
      { code: "FR", name: "France", flag: "🇫🇷" },
      { code: "IT", name: "Italy", flag: "🇮🇹" },
      { code: "ES", name: "Spain", flag: "🇪🇸" },
      { code: "NL", name: "Netherlands", flag: "🇳🇱" },
      { code: "SE", name: "Sweden", flag: "🇸🇪" },
      { code: "PL", name: "Poland", flag: "🇵🇱" },
      { code: "GB", name: "United Kingdom", flag: "🇬🇧" },
      { code: "AT", name: "Austria", flag: "🇦🇹" },
      { code: "CH", name: "Switzerland", flag: "🇨🇭" },
    ],
    latam: [
      { code: "BR", name: "Brazil", flag: "🇧🇷" },
      { code: "MX", name: "Mexico", flag: "🇲🇽" },
      { code: "AR", name: "Argentina", flag: "🇦🇷" },
      { code: "CL", name: "Chile", flag: "🇨🇱" },
      { code: "CO", name: "Colombia", flag: "🇨🇴" },
      { code: "PE", name: "Peru", flag: "🇵🇪" },
      { code: "EC", name: "Ecuador", flag: "🇪🇨" },
      { code: "UY", name: "Uruguay", flag: "🇺🇾" },
      { code: "PY", name: "Paraguay", flag: "🇵🇾" },
      { code: "BO", name: "Bolivia", flag: "🇧🇴" },
    ],
    india: [
      { code: "IN", name: "India", flag: "🇮🇳" },
      { code: "BD", name: "Bangladesh", flag: "🇧🇩" },
      { code: "PK", name: "Pakistan", flag: "🇵🇰" },
      { code: "LK", name: "Sri Lanka", flag: "🇱🇰" },
      { code: "NP", name: "Nepal", flag: "🇳🇵" },
      { code: "BT", name: "Bhutan", flag: "🇧🇹" },
      { code: "MV", name: "Maldives", flag: "🇲🇻" },
      { code: "AF", name: "Afghanistan", flag: "🇦🇫" },
      { code: "MM", name: "Myanmar", flag: "🇲🇲" },
      { code: "TH", name: "Thailand", flag: "🇹🇭" },
    ],
    japan: [
      { code: "JP", name: "Japan", flag: "🇯🇵" },
      { code: "KR", name: "South Korea", flag: "🇰🇷" },
      { code: "CN", name: "China", flag: "🇨🇳" },
      { code: "TW", name: "Taiwan", flag: "🇹🇼" },
      { code: "HK", name: "Hong Kong", flag: "🇭🇰" },
      { code: "SG", name: "Singapore", flag: "🇸🇬" },
      { code: "TH", name: "Thailand", flag: "🇹🇭" },
      { code: "VN", name: "Vietnam", flag: "🇻🇳" },
      { code: "PH", name: "Philippines", flag: "🇵🇭" },
      { code: "MY", name: "Malaysia", flag: "🇲🇾" },
    ],
  };

  const countries = selectedRegion ? regionCountries[selectedRegion] ?? [] : [];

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

      <div className="mt-4 border-t border-gray-100 pt-4">
        <p className="text-xs font-semibold text-gray-500">국가 선택</p>
        {selectedRegion === null ? (
          <p className="mt-2 text-xs text-gray-400">리전을 먼저 선택하세요.</p>
        ) : (
          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            {countries.map((country) => (
              <button
                key={country.code}
                type="button"
                className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-left ${
                  selectedCountry === country.code
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
                onClick={() => onSelectCountry(country.code)}
              >
                <span className="text-base">{country.flag}</span>
                <span>{country.name}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
