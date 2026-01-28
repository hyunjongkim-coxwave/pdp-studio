"use client";

import { useState } from "react";
import { Download, Link, Mail } from "lucide-react";
import type { Market, Scenario } from "@/lib/types";
import ImageWithFallback from "@/components/common/ImageWithFallback";
import Button from "@/components/common/Button";
import Modal from "@/components/common/Modal";
import { useToast } from "@/hooks/useToast";

interface PreviewPanelProps {
  scenario: Scenario;
  markets: Market[];
}

export default function PreviewPanel({ scenario, markets }: PreviewPanelProps) {
  const { addToast } = useToast();
  const [uploading, setUploading] = useState<Record<string, boolean>>({});
  const [uploadModal, setUploadModal] = useState<{
    marketName: string;
    url: string;
  } | null>(null);

  const uploadLinks: Record<string, string> = {
    ebay: "https://www.ebay.com/",
    otto: "https://www.otto.de/",
    lazada: "https://www.lazada.com/",
    shopee: "https://www.shopee.com/",
    tiktok: "https://www.tiktok.com/",
    rakuten: "https://www.rakuten.com/",
    flipkart: "https://www.flipkart.com/",
    mercado_libre: "https://www.mercadolibre.com/",
    nocnoc: "https://www.nocnoc.com/",
    makro: "https://www.makro.co.th/",
  };
  const finalImages =
    scenario.final_pdp_images && scenario.final_pdp_images.length > 0
      ? scenario.final_pdp_images
      : [scenario.final_pdp_image];

  const handleCopyLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast("클립보드에 복사되었습니다.", "success");
    } else {
      addToast("복사 기능을 사용할 수 없습니다.", "warning");
    }
  };

  const handleEmailShare = () => {
    if (typeof window !== "undefined") {
      window.location.href = `mailto:?subject=${encodeURIComponent(
        "PDP Asset Generator Preview"
      )}&body=${encodeURIComponent("생성된 PDP를 확인해주세요.")}`;
    }
  };

  const handleUpload = (marketId: string) => {
    setUploading((prev) => ({ ...prev, [marketId]: true }));
    setTimeout(() => {
      setUploading((prev) => ({ ...prev, [marketId]: false }));
      const market = markets.find((item) => item.id === marketId);
      const url = uploadLinks[marketId] ?? "https://www.lg.com/";
      setUploadModal({
        marketName: market?.name ?? "선택 마켓",
        url,
      });
    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-gray-800">최종 미리보기</h2>
        <div className="mt-3 rounded-lg border border-gray-100 bg-gray-50 p-4">
          <div className="space-y-3">
            {finalImages.map((image) => (
              <ImageWithFallback
                key={image}
                src={image}
                alt="최종 PDP"
                fallbackType="pdp-full"
                status="generated"
                className="w-full rounded-md object-cover"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="text-sm font-semibold text-gray-800">공유 및 내보내기</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={handleCopyLink}>
            <Link className="mr-2 h-4 w-4" /> 링크 복사
          </Button>
          <Button variant="secondary" size="sm" onClick={handleEmailShare}>
            <Mail className="mr-2 h-4 w-4" /> 이메일 공유
          </Button>
          <a
            className="inline-flex items-center rounded-md bg-gray-200 px-3 py-2 text-xs font-medium text-gray-700 hover:bg-gray-300"
            href={scenario.final_pdp_image}
            download
          >
            <Download className="mr-2 h-4 w-4" /> 이미지 다운로드
          </a>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="text-sm font-semibold text-gray-800">타겟 마켓 업로드</h3>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {markets.length === 0 && (
            <p className="text-sm text-gray-500">선택된 마켓이 없습니다.</p>
          )}
          {markets.map((market) => (
            <div key={market.id} className="flex items-center justify-between rounded-lg border border-gray-200 px-3 py-2">
              <span className="text-sm text-gray-700">{market.name}</span>
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleUpload(market.id)}
                disabled={uploading[market.id]}
              >
                {uploading[market.id] ? "업로드 중..." : "업로드"}
              </Button>
            </div>
          ))}
        </div>
      </div>

      <Modal
        isOpen={uploadModal !== null}
        onClose={() => setUploadModal(null)}
        title="업로드 완료"
      >
        <p className="text-sm text-gray-700">
          {uploadModal?.marketName} 업로드가 완료되었습니다. 바로가기 링크를 확인하세요.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="ghost" size="sm" onClick={() => setUploadModal(null)}>
            닫기
          </Button>
          <a
            href={uploadModal?.url ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
          >
            링크 바로가기
          </a>
        </div>
      </Modal>
    </div>
  );
}
