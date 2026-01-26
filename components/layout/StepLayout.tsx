"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Header from "@/components/layout/Header";
import Stepper from "@/components/layout/Stepper";
import StepNavigation from "@/components/layout/StepNavigation";
import { steps } from "@/components/layout/steps";

interface StepLayoutProps {
  currentStep: number;
  completedSteps: number[];
  children: React.ReactNode;
  canPrev?: boolean;
  canNext?: boolean;
  onPrev?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  hidePrev?: boolean;
  hideNext?: boolean;
  transitionDelayMs?: number;
}

export default function StepLayout({
  currentStep,
  completedSteps,
  children,
  canPrev,
  canNext,
  onPrev,
  onNext,
  nextLabel,
  hidePrev,
  hideNext,
  transitionDelayMs = 2000,
}: StepLayoutProps) {
  const router = useRouter();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMountedRef = useRef(true);
  const currentIndex = steps.findIndex((step) => step.number === currentStep);
  const prevStep = steps[currentIndex - 1];
  const nextStep = steps[currentIndex + 1];
  const resolvedCanPrev = canPrev ?? Boolean(prevStep);
  const resolvedCanNext = canNext ?? Boolean(nextStep);

  const runPrev = onPrev ?? (() => prevStep && router.push(prevStep.path));
  const runNext = onNext ?? (() => nextStep && router.push(nextStep.path));
  const canPrevAction = resolvedCanPrev && !isTransitioning;
  const canNextAction = resolvedCanNext && !isTransitioning;

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerTransition = (action: () => void, allowed: boolean) => {
    if (!allowed || isTransitioning) {
      return;
    }
    setIsTransitioning(true);
    timerRef.current = setTimeout(() => {
      action();
      if (isMountedRef.current) {
        setIsTransitioning(false);
      }
    }, transitionDelayMs);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Header />
      <Stepper currentStep={currentStep} completedSteps={completedSteps} />
      <main className="flex-1 px-6 py-8">{children}</main>
      <StepNavigation
        onPrev={() => triggerTransition(runPrev, resolvedCanPrev)}
        onNext={() => triggerTransition(runNext, resolvedCanNext)}
        canPrev={canPrevAction}
        canNext={canNextAction}
        nextLabel={nextLabel}
        hidePrev={hidePrev}
        hideNext={hideNext}
      />
      {isTransitioning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80">
          <div className="flex flex-col items-center gap-3 rounded-lg bg-white px-6 py-4 shadow-lg">
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />
            <p className="text-sm text-gray-600">로딩 중...</p>
          </div>
        </div>
      )}
    </div>
  );
}
