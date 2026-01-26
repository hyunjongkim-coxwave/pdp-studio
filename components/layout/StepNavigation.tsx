"use client";

import Button from "@/components/common/Button";

interface StepNavigationProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
  nextLabel?: string;
  hidePrev?: boolean;
  hideNext?: boolean;
}

export default function StepNavigation({
  onPrev,
  onNext,
  canPrev,
  canNext,
  nextLabel = "다음",
  hidePrev = false,
  hideNext = false,
}: StepNavigationProps) {
  return (
    <div className="flex items-center justify-between border-t border-gray-200 bg-white px-6 py-4">
      {hidePrev ? <span /> : (
        <Button variant="secondary" size="md" disabled={!canPrev} onClick={onPrev}>
          이전
        </Button>
      )}
      {hideNext ? <span /> : (
        <Button variant="primary" size="md" disabled={!canNext} onClick={onNext}>
          {nextLabel}
        </Button>
      )}
    </div>
  );
}
