"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Link, Mail, Upload, FileText, Loader2, Code, Eye } from "lucide-react";
import StepLayout from "@/components/layout/StepLayout";
import ProductHTMLView from "@/components/step4/ProductHTMLView";
import ImageWithFallback from "@/components/common/ImageWithFallback";
import Button from "@/components/common/Button";
import { useWorkflow } from "@/hooks/useWorkflow";
import { useToast } from "@/hooks/useToast";

const cmsTags = ["LG", "gram Pro", "Laptop", "17 inch", "Intel Ultra", "RTX 5050"];

export default function Step7Page() {
  const router = useRouter();
  const { selectedScenario, selectedMarkets } = useWorkflow();
  const { addToast } = useToast();
  const [uploading, setUploading] = useState<Record<string, boolean>>({});
  const [showHtmlCode, setShowHtmlCode] = useState(false);

  const handlePrev = () => {
    router.push("/steps/6-legal");
  };

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast("클립보드에 복사되었습니다.", "success");
    }
  };

  const handleEmailShare = () => {
    if (typeof window !== "undefined") {
      window.location.href = `mailto:?subject=${encodeURIComponent(
        "LG gram Pro PDP Preview"
      )}&body=${encodeURIComponent("생성된 PDP를 확인해주세요.")}`;
    }
  };

  const handleUpload = (marketId: string, marketName: string) => {
    setUploading((prev) => ({ ...prev, [marketId]: true }));
    setTimeout(() => {
      setUploading((prev) => ({ ...prev, [marketId]: false }));
      addToast(`${marketName}에 업로드가 완료되었습니다.`, "success");
    }, 1500);
  };

  if (!selectedScenario) {
    router.replace("/steps/1-product");
    return null;
  }

  return (
    <StepLayout
      currentStep={7}
      completedSteps={[1, 2, 3, 4, 5, 6]}
      onPrev={handlePrev}
      canPrev
      hideNext
    >
      <div className="mb-6">
        <h1 className="text-2xl font-semibold">Step 7: Preview 및 업로드</h1>
        <p className="mt-2 text-sm text-gray-600">
          최종 결과를 확인하고 공유 또는 업로드를 진행하세요.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[7fr_3fr]">
        {/* 좌측 7: HTML 미리보기 (높이 제한 + 스크롤) */}
        <div className="flex flex-col">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">최종 콘텐츠</span>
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
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>LG gram Pro 17" - eBay Germany</title>
  <style>
    :root { --lg-red: #A50034; }
    body { font-family: Arial, sans-serif; }
    .hero { background: #1a1a1a; color: white; padding: 3rem; }
    .features { background: #f5f5f5; padding: 3rem; }
    .feature-card { background: white; border-radius: 12px; }
    .specs table { width: 100%; border-collapse: collapse; }
    .warranty { border: 2px solid var(--lg-red); }
  </style>
</head>
<body>
  <section class="hero">
    <h1>17" LG gram Pro Laptop</h1>
    <p>Model: 17Z90TR-E.AD88A1 | Obsidian Black</p>
    <img src="1-product-main.png" alt="LG gram Pro 17" />
  </section>

  <section class="features">
    <h2>Key Features</h2>
    <div class="feature-grid">
      <div class="feature-card">
        <img src="2-intell-core-ultra.png" />
        <h3>Intel® Core™ Ultra 7 255H</h3>
        <p>Next-gen AI-ready processor with NPU</p>
      </div>
      <div class="feature-card">
        <img src="3-NVMe.png" />
        <h3>1TB NVMe Gen4 SSD</h3>
        <p>Ultra-fast storage with expansion slot</p>
      </div>
      <div class="feature-card">
        <img src="4-RTX5050.png" />
        <h3>NVIDIA GeForce RTX 5050</h3>
        <p>8GB GDDR7 with DLSS 4</p>
      </div>
    </div>
  </section>

  <section class="specs">
    <h2>Specifications</h2>
    <table>
      <tr><td>Display</td><td>17" WQXGA, 144Hz VRR</td></tr>
      <tr><td>Memory</td><td>32GB LPDDR5X</td></tr>
      <tr><td>Weight</td><td>1.479kg</td></tr>
      <tr><td>Battery</td><td>90Wh, Up to 27 hours</td></tr>
    </table>
  </section>

  <section class="warranty">
    <h2>Warranty & Support</h2>
    <p>12-Month Comprehensive Warranty</p>
    <p>Labour: 12 Months | Parts: 12 Months</p>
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

        {/* 우측 3: 사이드바 */}
        <div className="space-y-6">
          {/* 타겟 마켓 업로드 - 강조된 섹션 */}
          <div className="rounded-xl border-2 border-[#A50034] bg-gradient-to-br from-[#fff5f7] to-white p-6 shadow-lg">
            <h3 className="flex items-center gap-3 text-lg font-bold text-gray-900">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A50034] text-white">
                <Upload className="h-5 w-5" />
              </div>
              타겟 마켓 업로드
            </h3>
            <p className="mt-2 text-sm text-gray-600">
              생성된 PDP 콘텐츠를 선택한 마켓에 바로 업로드하세요.
            </p>
            <div className="mt-6 space-y-4">
              {selectedMarkets.length === 0 && (
                <p className="text-sm text-gray-500">선택된 마켓이 없습니다.</p>
              )}
              {selectedMarkets.map((market) => (
                <div
                  key={market.id}
                  className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <ImageWithFallback
                      src={market.logo}
                      alt={market.name}
                      fallbackType="thumbnail"
                      className="h-10 w-10 rounded-lg object-contain"
                    />
                    <div>
                      <span className="text-base font-semibold text-gray-800">{market.name}</span>
                      <p className="text-xs text-gray-500">Ready to upload</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleUpload(market.id, market.name)}
                    disabled={uploading[market.id]}
                    className="rounded-lg bg-[#A50034] px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#8a002c] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {uploading[market.id] ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        업로드 중...
                      </span>
                    ) : (
                      "업로드"
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* 공유 및 내보내기 */}
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <h3 className="flex items-center gap-2 text-base font-semibold text-gray-800">
              <Download className="h-5 w-5 text-[#A50034]" />
              공유 및 내보내기
            </h3>
            <div className="mt-4 space-y-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={handleCopyLink}
                className="w-full justify-start py-3"
              >
                <Link className="mr-3 h-5 w-5" /> 링크 복사
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleEmailShare}
                className="w-full justify-start py-3"
              >
                <Mail className="mr-3 h-5 w-5" /> 이메일 공유
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => addToast("HTML 파일을 다운로드했습니다.", "success")}
                className="w-full justify-start py-3"
              >
                <Download className="mr-3 h-5 w-5" /> HTML 다운로드
              </Button>
            </div>
          </div>

          {/* CMS 등록정보 */}
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <h3 className="flex items-center gap-2 text-base font-semibold text-gray-800">
              <FileText className="h-5 w-5 text-[#A50034]" />
              CMS 등록 정보
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div>
                <p className="text-xs font-medium text-gray-500">제목</p>
                <p className="mt-1 text-base text-gray-800">LG gram Pro 17&quot; Laptop (17Z90TR)</p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">설명</p>
                <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                  Ultra-light 17&quot; laptop with Intel Core Ultra 7, RTX 5050, 32GB RAM.
                  Perfect for professionals and creators.
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">카테고리</p>
                <p className="mt-1 text-sm text-gray-600">
                  Computing &gt; Laptops &gt; Business
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-gray-500">태그</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {cmsTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => addToast("CMS 정보가 복사되었습니다.", "success")}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                복사
              </button>
              <button
                type="button"
                onClick={() => addToast("CSV 파일을 내보냈습니다.", "success")}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                CSV
              </button>
            </div>
          </div>
        </div>
      </div>
    </StepLayout>
  );
}
