"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { steps } from "@/components/layout/steps";

interface StepperProps {
  currentStep: number;
  completedSteps: number[];
}

export default function Stepper({ currentStep, completedSteps }: StepperProps) {
  return (
    <nav className="border-b border-gray-200 bg-white px-6 py-4" aria-label="Progress">
      <ol className="flex items-center justify-between gap-2">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.number);
          const isCurrent = step.number === currentStep;
          const isClickable = isCompleted && !isCurrent;
          const circleClasses = isCurrent
            ? "border-blue-600 bg-blue-600 text-white"
            : isCompleted
            ? "border-blue-600 bg-white text-blue-600"
            : "border-gray-300 bg-white text-gray-400";
          const labelClasses = isCurrent
            ? "text-blue-600"
            : isCompleted
            ? "text-gray-900"
            : "text-gray-400";

          const content = (
            <div className="flex flex-col items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-semibold ${circleClasses}`}
                aria-current={isCurrent ? "step" : undefined}
              >
                {isCompleted && !isCurrent ? (
                  <Check className="h-4 w-4" aria-hidden="true" />
                ) : (
                  step.number
                )}
              </div>
              <span className={`text-xs font-medium ${labelClasses}`}>{step.label}</span>
            </div>
          );

          return (
            <li key={step.number} className="flex flex-1 items-center">
              {isClickable ? (
                <Link
                  href={step.path}
                  className="flex w-full items-center justify-center"
                >
                  {content}
                </Link>
              ) : (
                <div className="flex w-full items-center justify-center">{content}</div>
              )}
              {index < steps.length - 1 && (
                <div className="mx-2 hidden h-px flex-1 bg-gray-200 md:block" aria-hidden="true" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
