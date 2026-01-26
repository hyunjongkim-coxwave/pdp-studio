"use client";

import Button from "@/components/common/Button";

interface StepNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  nextLabel?: string;
}

export default function StepNavigation({
  onPrev,
  onNext,
  canPrev,
  canNext,
  nextLabel = "다음",
}: StepNavigationProps) {
  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white px-6 py-4">
      <Button variant="secondary" size="md" disabled={!canPrev} onClick={onPrev}>
        이전
      </Button>
      <Button variant="primary" size="md" disabled={!canNext} onClick={onNext}>
        {nextLabel}
      </Button>
    </div>
  );
}
