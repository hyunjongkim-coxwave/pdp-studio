"use client";

import { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle, XCircle } from "lucide-react";
import type { ChecklistItem, ChecklistSummary } from "@/lib/types";
import Modal from "@/components/common/Modal";
import Button from "@/components/common/Button";
import { useToast } from "@/hooks/useToast";

interface ChecklistData {
  checklist: ChecklistItem[];
  summary: ChecklistSummary;
}

const statusIcon = {
  pass: CheckCircle,
  warning: AlertTriangle,
  fail: XCircle,
};

const statusStyles = {
  pass: "text-green-600",
  warning: "text-yellow-500",
  fail: "text-red-600",
};

const statusBadge = {
  pass: "bg-green-100 text-green-700",
  warning: "bg-yellow-100 text-yellow-700",
  fail: "bg-red-100 text-red-700",
};

export default function GEOChecklist() {
  const { addToast } = useToast();
  const [data, setData] = useState<ChecklistData | null>(null);
  const [editingItem, setEditingItem] = useState<ChecklistItem | null>(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    fetch("/data/geo-checklist.json")
      .then((res) => res.json())
      .then((payload) => setData(payload));
  }, []);

  const handleAutoFix = (item: ChecklistItem) => {
    addToast(`${item.name} 항목이 자동 수정되었습니다.`, "success");
  };

  const handleOpenEdit = (item: ChecklistItem) => {
    setEditingItem(item);
    setEditValue(item.current_value);
  };

  const handleSaveEdit = () => {
    setEditingItem(null);
    addToast("수정 내용이 저장되었습니다.", "success");
  };

  if (!data) {
    return <p className="text-sm text-gray-500">GEO 데이터를 불러오는 중...</p>;
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <p className="text-sm font-semibold text-gray-700">
          GEO 점수: {data.summary.score}/100
        </p>
        <div className="mt-2 h-2 w-full rounded-full bg-gray-100">
          <div
            className="h-2 rounded-full bg-blue-600"
            style={{ width: `${data.summary.score}%` }}
          />
        </div>
      </div>

      <div className="space-y-3">
        {data.checklist.map((item) => {
          const Icon = statusIcon[item.status];
          return (
            <div key={item.id} className="rounded-lg border border-gray-200 bg-white p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Icon className={`mt-0.5 h-5 w-5 ${statusStyles[item.status]}`} />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">{item.description}</p>
                  </div>
                </div>
                <span className={`rounded-full px-2 py-1 text-xs ${statusBadge[item.status]}`}>
                  {item.status}
                </span>
              </div>
              <div className="mt-3 text-sm text-gray-700">
                <p>현재: {item.current_value}</p>
                {item.recommendation && (
                  <p className="mt-2 text-xs text-gray-500">💡 {item.recommendation}</p>
                )}
              </div>
              {item.status !== "pass" && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleAutoFix(item)}
                  >
                    자동 수정
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => handleOpenEdit(item)}>
                    직접 수정
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-xs text-gray-400">※ 이 검토 결과는 테스트 데이터입니다</p>

      <Modal
        isOpen={editingItem !== null}
        onClose={() => setEditingItem(null)}
        title="직접 수정"
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-700">{editingItem?.name}</p>
          <textarea
            className="w-full rounded-md border border-gray-200 px-3 py-2 text-sm"
            rows={4}
            value={editValue}
            onChange={(event) => setEditValue(event.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setEditingItem(null)}>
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
