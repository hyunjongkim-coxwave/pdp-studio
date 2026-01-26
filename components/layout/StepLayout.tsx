"use client";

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
}: StepLayoutProps) {
  const router = useRouter();
  const currentIndex = steps.findIndex((step) => step.number === currentStep);
  const prevStep = steps[currentIndex - 1];
  const nextStep = steps[currentIndex + 1];
  const resolvedCanPrev = canPrev ?? Boolean(prevStep);
  const resolvedCanNext = canNext ?? Boolean(nextStep);

  const handlePrev = onPrev ?? (() => prevStep && router.push(prevStep.path));
  const handleNext = onNext ?? (() => nextStep && router.push(nextStep.path));

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
      <Header />
      <Stepper currentStep={currentStep} completedSteps={completedSteps} />
      <main className="flex-1 px-6 py-8">{children}</main>
      <StepNavigation
        onPrev={handlePrev}
        onNext={handleNext}
        canPrev={resolvedCanPrev}
        canNext={resolvedCanNext}
        nextLabel={nextLabel}
        hidePrev={hidePrev}
        hideNext={hideNext}
      />
    </div>
  );
}
