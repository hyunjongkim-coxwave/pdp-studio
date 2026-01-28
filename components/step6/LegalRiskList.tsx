"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle } from "lucide-react";
import type { LegalRisk } from "@/lib/types";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import { useToast } from "@/hooks/useToast";

interface LegalRiskData {
  risks: LegalRisk[];
  summary: {
    total: number;
    high: number;
    medium: number;
    low: number;
  };
}

const severityOrder = {
  high: 0,
  medium: 1,
  low: 2,
};

const severityLabel = {
  high: "높음",
  medium: "중간",
  low: "낮음",
};

const severityColor = {
  high: "text-red-600",
  medium: "text-yellow-600",
  low: "text-green-600",
};

export default function LegalRiskList() {
  const { addToast } = useToast();
  const [data, setData] = useState<LegalRiskData | null>(null);
  const [ignoredIds, setIgnoredIds] = useState<string[]>([]);
  const [editingRisk, setEditingRisk] = useState<LegalRisk | null>(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    fetch("/data/legal-risks.json")
      .then((res) => res.json())
      .then((payload) => setData(payload));
  }, []);

  const sortedRisks = useMemo(() => {
    if (!data) {
      return [];
    }
    return [...data.risks].sort(
      (a, b) => severityOrder[a.severity] - severityOrder[b.severity]
    );
  }, [data]);

  const handleApplySuggestion = (_risk: LegalRisk) => {
    addToast("제안대로 수정되었습니다.", "success");
  };

  const handleOpenEdit = (risk: LegalRisk) => {
    setEditingRisk(risk);
    setEditValue(risk.original_text);
  };

  const handleSaveEdit = () => {
    setEditingRisk(null);
    addToast("수정 내용이 저장되었습니다.", "success");
  };

  const handleIgnore = (riskId: string) => {
    setIgnoredIds((prev) => (prev.includes(riskId) ? prev : [...prev, riskId]));
  };

  if (!data) {
    return <p className="text-sm text-gray-500">법무 리스크 데이터를 불러오는 중...</p>;
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <p className="text-sm font-semibold text-gray-800">발견된 리스크: {data.summary.total}건</p>
        <p className="mt-2 text-sm text-gray-500">
          🔴 높음: {data.summary.high} 🟡 중간: {data.summary.medium} 🟢 낮음: {data.summary.low}
        </p>
      </div>

      {sortedRisks.map((risk) => {
        const ignored = ignoredIds.includes(risk.id);
        return (
          <div
            key={risk.id}
            className={`rounded-lg border border-gray-200 bg-white p-4 ${
              ignored ? "opacity-50" : ""
            }`}
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className={`h-4 w-4 ${severityColor[risk.severity]}`} />
              <span className={`text-sm font-semibold ${severityColor[risk.severity]}`}>
                {severityLabel[risk.severity]}
              </span>
            </div>
            <div className="mt-3 space-y-2 text-sm text-gray-700">
              <p>원문: &quot;{risk.original_text}&quot;</p>
              <p>문제: {risk.issue}</p>
              <p>관련 법규: {risk.regulation}</p>
              <p className="text-xs text-gray-500">💡 수정 제안: {risk.recommendation}</p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => handleApplySuggestion(risk)}>
                제안대로 수정
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(risk)}>
                직접 수정
              </Button>
              <Button variant="ghost" size="sm" onClick={() => handleIgnore(risk.id)}>
                무시
              </Button>
            </div>
          </div>
        );
      })}

      <p className="text-xs text-gray-400">※ 이 검토 결과는 테스트 데이터입니다</p>

      <Modal
        isOpen={editingRisk !== null}
        onClose={() => setEditingRisk(null)}
        title="직접 수정"
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-700">{editingRisk?.original_text}</p>
          <textarea
            className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
            rows={4}
            value={editValue}
            onChange={(event) => setEditValue(event.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditingRisk(null)}>
              취소
            </Button>
            <Button variant="primary" size="sm" onClick={handleSaveEdit}>
              저장
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
