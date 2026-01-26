"use client";

import { useState } from "react";
import Modal from "@/components/common/Modal";

interface VersionHistoryProps {
  onSelectVersion: (versionId: string) => void;
}

const mockVersions = [
  { id: "v3", label: "v3 (현재)", time: "방금 전" },
  { id: "v2", label: "v2", time: "10분 전" },
  { id: "v1", label: "v1", time: "30분 전" },
];

export default function VersionHistory({ onSelectVersion }: VersionHistoryProps) {
  const [selectedVersion, setSelectedVersion] = useState<string | null>(null);

  const handleConfirm = () => {
    if (selectedVersion) {
      onSelectVersion(selectedVersion);
    }
    setSelectedVersion(null);
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-3">
      <h2 className="text-xs font-semibold text-gray-600">버전 히스토리</h2>
      <div className="mt-3 space-y-2">
        {mockVersions.map((version) => (
          <button
            key={version.id}
            type="button"
            className="flex w-full items-center justify-between rounded-md border border-gray-200 px-3 py-2 text-xs hover:bg-gray-50"
            onClick={() => setSelectedVersion(version.id)}
          >
            <span>{version.label}</span>
            <span className="text-gray-400">{version.time}</span>
          </button>
        ))}
      </div>
      <Modal
        isOpen={selectedVersion !== null}
        onClose={() => setSelectedVersion(null)}
        title="버전 되돌리기"
      >
        <p className="text-sm text-gray-700">해당 버전으로 되돌리시겠습니까?</p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            className="rounded-md border border-gray-200 px-3 py-2 text-sm"
            onClick={() => setSelectedVersion(null)}
          >
            취소
          </button>
          <button
            type="button"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm text-white"
            onClick={handleConfirm}
          >
            확인
          </button>
        </div>
      </Modal>
    </div>
  );
}
