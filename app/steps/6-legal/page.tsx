"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Code, Eye } from "lucide-react";
import StepLayout from "@/components/layout/StepLayout";
import ProductHTMLView from "@/components/step4/ProductHTMLView";
import LegalRiskList from "@/components/step6/LegalRiskList";
import { useWorkflow } from "@/hooks/useWorkflow";

export default function Step6Page() {
  const router = useRouter();
  const { selectedScenario, setStep } = useWorkflow();
  const [showHtmlCode, setShowHtmlCode] = useState(false);

  const handleNext = () => {
    setStep(7);
    router.push("/steps/7-preview");
  };

  const handlePrev = () => {
    router.push("/steps/5-seo-geo");
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  return (
    <StepLayout
      currentStep={6}
      completedSteps={[1, 2, 3, 4, 5]}
      onNext={handleNext}
      onPrev={handlePrev}
      canNext
      canPrev
      nextLabel="Preview →"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 6: 법무 검토</h1>
        <p className="mt-2 text-sm text-gray-600">
          법적 리스크를 확인하고 수정 제안을 검토하세요.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* 좌측: HTML 뷰 (높이 제한 + 스크롤) */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">콘텐츠 미리보기</span>
            <button
              type="button"
              onClick={() => setShowHtmlCode(!showHtmlCode)}
              className="flex items-center gap-1 rounded-md border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:bg-gray-50"
            >
              {showHtmlCode ? <Eye className="h-3 w-3" /> : <Code className="h-3 w-3" />}
              {showHtmlCode ? "미리보기" : "HTML 보기"}
            </button>
          </div>
          {showHtmlCode ? (
            <div className="h-[1000px] overflow-auto rounded-lg border border-gray-200 bg-gray-900 p-4">
              <pre className="text-xs text-green-400">
{`<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <title>LG gram Pro 17" - Product Detail Page</title>
</head>
<body>
  <section class="hero">
    <h1>17" LG gram Pro Laptop</h1>
    <p>Model: 17Z90TR-E.AD88A1</p>
  </section>

  <section class="legal">
    <h2>Legal & Compliance</h2>
    <ul>
      <li>CE Certified</li>
      <li>FCC Compliant</li>
      <li>Energy Star Certified</li>
    </ul>
    <p class="disclaimer">
      Specifications subject to change without notice.
      Images for illustration purposes only.
    </p>
  </section>

  <section class="warranty">
    <h2>Warranty Information</h2>
    <p>Labour: 12 Months</p>
    <p>Parts: 12 Months</p>
    <p>
      Full manufacturer warranty coverage for
      defects in materials and workmanship.
    </p>
  </section>

  <footer>
    <p>© 2025 LG Electronics. All rights reserved.</p>
  </footer>
</body>
</html>`}
              </pre>
            </div>
          ) : (
            <div className="h-[1000px] overflow-hidden rounded-lg border border-gray-200">
              <ProductHTMLView />
            </div>
          )}
        </div>

        {/* 우측: 법무 검토 리스트 */}
        <div>
          <LegalRiskList />
        </div>
      </div>
    </StepLayout>
  );
}
