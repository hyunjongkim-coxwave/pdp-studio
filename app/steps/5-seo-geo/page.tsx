"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Code, Eye } from "lucide-react";
import StepLayout from "@/components/layout/StepLayout";
import ProductHTMLView from "@/components/step4/ProductHTMLView";
import SEOChecklist from "@/components/step5/SEOChecklist";
import GEOChecklist from "@/components/step5/GEOChecklist";
import { useWorkflow } from "@/hooks/useWorkflow";

export default function Step5Page() {
  const router = useRouter();
  const { selectedScenario, setStep } = useWorkflow();
  const [activeTab, setActiveTab] = useState<"seo" | "geo">("seo");
  const [showHtmlCode, setShowHtmlCode] = useState(false);

  const handleNext = () => {
    setStep(6);
    router.push("/steps/6-legal");
  };

  const handlePrev = () => {
    router.push("/steps/4-editor");
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  return (
    <StepLayout
      currentStep={5}
      completedSteps={[1, 2, 3, 4]}
      onNext={handleNext}
      onPrev={handlePrev}
      canNext
      canPrev
      nextLabel="법무 검토 →"
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 5: SEO/GEO 검토</h1>
        <p className="mt-2 text-sm text-gray-600">
          SEO 및 GEO 체크리스트 결과를 확인하세요.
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
    <img src="1-product-main.png" alt="LG gram Pro" />
  </section>

  <section class="features">
    <h2>Key Features</h2>
    <div class="feature-grid">
      <div class="feature">
        <img src="2-intell-core-ultra.png" />
        <h3>Intel Core Ultra 7 255H</h3>
      </div>
      <div class="feature">
        <img src="3-NVMe.png" />
        <h3>1TB NVMe Gen4 SSD</h3>
      </div>
      <!-- ... more features ... -->
    </div>
  </section>

  <section class="specs">
    <h2>Specifications</h2>
    <table>
      <tr><td>Display</td><td>17" WQXGA</td></tr>
      <tr><td>RAM</td><td>32GB LPDDR5X</td></tr>
      <tr><td>Weight</td><td>1.479kg</td></tr>
    </table>
  </section>

  <section class="warranty">
    <h2>Warranty</h2>
    <p>12 Month Labour & Parts Coverage</p>
  </section>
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

        {/* 우측: SEO/GEO 체크리스트 */}
        <div className="flex flex-col">
          <div className="rounded-lg border border-gray-200 bg-white p-2">
            <div className="flex gap-2">
              <button
                type="button"
                className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === "seo"
                    ? "bg-[#A50034] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab("seo")}
              >
                SEO
              </button>
              <button
                type="button"
                className={`flex-1 rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                  activeTab === "geo"
                    ? "bg-[#A50034] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                onClick={() => setActiveTab("geo")}
              >
                GEO
              </button>
            </div>
          </div>
          <div className="mt-4">
            {activeTab === "seo" ? <SEOChecklist /> : <GEOChecklist />}
          </div>
        </div>
      </div>
    </StepLayout>
  );
}
