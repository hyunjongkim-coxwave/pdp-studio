"use client";

import Button from "@/components/common/Button";
import { useToast } from "@/hooks/useToast";

const cmsTags = ["LG", "StanbyME", "Portable Monitor", "Touch Screen"];

export default function CMSUploader() {
  const { addToast } = useToast();

  return (
    <div className="space-y-6">
      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-gray-800">CMS 등록 정보 (AI 생성)</h2>
        <div className="mt-4 space-y-4 text-sm text-gray-700">
          <div>
            <p className="text-xs text-gray-500">제목</p>
            <div className="mt-1 rounded-md border border-gray-200 bg-gray-50 px-3 py-2">
              LG StanbyME 27" Portable Smart Touch Screen
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500">설명</p>
            <div className="mt-1 rounded-md border border-gray-200 bg-gray-50 px-3 py-2">
              Experience ultimate flexibility with the LG StanbyME. Enjoy streaming anywhere with a
              portable smart touch screen and long-lasting battery.
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500">카테고리</p>
            <div className="mt-1 rounded-md border border-gray-200 bg-gray-50 px-3 py-2">
              Electronics &gt; TVs &amp; Monitors &gt; Portable Displays
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-500">태그</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {cmsTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-2.5 py-1 text-xs text-gray-600"
                >
                  {tag}
                </span>
              ))}
              <button
                type="button"
                className="rounded-full border border-dashed border-gray-300 px-2.5 py-1 text-xs text-gray-500"
              >
                +추가
              </button>
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => addToast("CMS 정보가 복사되었습니다.", "success")}>
            CMS 정보 복사
          </Button>
          <Button variant="secondary" size="sm" onClick={() => addToast("CSV 파일을 내보냈습니다.", "success")}>
            CSV 내보내기
          </Button>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <h3 className="text-sm font-semibold text-gray-800">AI 모니터링</h3>
        <p className="mt-2 text-sm text-gray-500">준비 중입니다.</p>
      </div>
    </div>
  );
}
