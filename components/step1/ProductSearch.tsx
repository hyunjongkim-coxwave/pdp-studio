"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Scenario } from "@/lib/types";
import { useScenarios } from "@/hooks/useScenarios";
import ImageWithFallback from "@/components/common/ImageWithFallback";

interface ProductSearchProps {
  onSelectScenario: (scenario: Scenario) => void;
  selectedScenarioId: string | null;
}

export default function ProductSearch({
  onSelectScenario,
  selectedScenarioId,
}: ProductSearchProps) {
  const { scenarios, loading } = useScenarios();
  const [query, setQuery] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const categories = [
    "전체",
    "TV/Audio",
    "Appliance",
    "Heating&Cooling",
    "Computing",
    "Accessories",
  ];

  const filteredScenarios = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();
    let result = scenarios;

    if (selectedCategory !== "전체") {
      result = result.filter((scenario) => scenario.product.category === selectedCategory);
    }

    if (!keyword) {
      return result;
    }

    return result.filter((scenario) => {
      const name = scenario.product.name.toLowerCase();
      const sku = scenario.product.sku.toLowerCase();
      return name.includes(keyword) || sku.includes(keyword);
    });
  }, [searchTerm, scenarios, selectedCategory]);

  const handleSearch = () => {
    setSearchTerm(query);
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <label className="text-sm font-medium text-gray-700" htmlFor="category">
        카테고리 선택
      </label>
      <select
        id="category"
        className="mt-2 w-full rounded-md border border-gray-200 bg-gray-50 px-3 py-2 text-sm"
        value={selectedCategory}
        onChange={(event) => setSelectedCategory(event.target.value)}
      >
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <div className="mt-4">
        <label className="text-sm font-medium text-gray-700" htmlFor="search">
          제품명 / SKU 검색
        </label>
        <div className="mt-2 flex items-center gap-2">
          <div className="flex flex-1 items-center gap-2 rounded-md border border-gray-200 bg-white px-3 py-2">
            <Search className="h-4 w-4 text-gray-400" aria-hidden="true" />
            <input
              id="search"
              className="w-full text-sm outline-none"
              placeholder="제품명 또는 SKU 검색"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  handleSearch();
                }
              }}
            />
          </div>
          <button
            type="button"
            className="h-10 rounded-md bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
            onClick={handleSearch}
          >
            검색
          </button>
        </div>
      </div>

      <div className="mt-6">
        <p className="text-xs font-semibold text-gray-500">검색 결과</p>
        <div className="mt-3 space-y-3">
          {!searchTerm && (
            <p className="text-sm text-gray-500">제품명 또는 SKU를 검색해주세요.</p>
          )}
          {searchTerm && loading && <p className="text-sm text-gray-500">불러오는 중...</p>}
          {searchTerm && !loading && filteredScenarios.length === 0 && (
            <p className="text-sm text-gray-500">검색 결과가 없습니다.</p>
          )}
          {searchTerm && filteredScenarios.map((scenario) => {
            const isSelected = scenario.id === selectedScenarioId;
            return (
              <button
                type="button"
                key={scenario.id}
                className={`flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors ${
                  isSelected
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
                onClick={() => onSelectScenario(scenario)}
              >
                <ImageWithFallback
                  src={scenario.product.thumbnail}
                  alt={scenario.product.name}
                  fallbackType="thumbnail"
                  className="h-12 w-12 rounded-md object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {scenario.product.name}
                  </p>
                  <p className="text-xs text-gray-500">{scenario.product.sku}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
