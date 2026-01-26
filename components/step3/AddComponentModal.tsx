"use client";

import type { Component } from "@/lib/types";
import Modal from "@/components/common/Modal";

interface AddComponentModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableComponents: Component[];
  onAdd: (componentId: string) => void;
}

export default function AddComponentModal({
  isOpen,
  onClose,
  availableComponents,
  onAdd,
}: AddComponentModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="컴포넌트 추가">
      <div className="space-y-2">
        {availableComponents.length === 0 && (
          <p className="text-sm text-gray-500">추가 가능한 컴포넌트가 없습니다.</p>
        )}
        {availableComponents.map((component) => (
          <button
            key={component.id}
            type="button"
            className="flex w-full items-center justify-between rounded-md border border-gray-200 px-3 py-2 text-left text-sm hover:bg-gray-50"
            onClick={() => onAdd(component.id)}
          >
            <span>
              {component.name_ko} <span className="text-xs text-gray-400">{component.name}</span>
            </span>
            <span className="text-xs text-blue-600">추가</span>
          </button>
        ))}
      </div>
    </Modal>
  );
}
