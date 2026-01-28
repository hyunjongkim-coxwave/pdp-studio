"use client";

export default function ProductHTMLView() {
  return (
    <div className="h-full overflow-y-auto rounded-lg border border-gray-200 bg-white">
      {/* LG gram Pro 상세 페이지 HTML 뷰 */}
      <div className="mx-auto max-w-4xl">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-b from-[#1a1a1a] to-[#2d2d2d] px-8 py-12 text-white">
          <div className="text-center">
            <p className="mb-2 text-sm font-medium tracking-wider text-[#A50034]">LG gram Pro</p>
            <h1 className="text-3xl font-bold">17&quot; LG gram Pro Laptop</h1>
            <p className="mt-2 text-gray-400">Model: 17Z90TR-E.AD88A1 | Obsidian Black</p>
          </div>
          <img
            src="/ebay-deutch/1-product-main.png"
            alt="LG gram Pro 17"
            className="mx-auto mt-8 max-h-80 object-contain"
          />
        </section>

        {/* Key Features Section */}
        <section className="bg-[#f5f5f5] px-8 py-12">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
            <span className="border-b-4 border-[#A50034] pb-2">Key Features</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Intel Core Ultra */}
            <div className="overflow-hidden rounded-xl bg-white shadow-md">
              <img
                src="/ebay-deutch/2-intell-core-ultra.png"
                alt="Intel Core Ultra"
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">Intel® Core™ Ultra 7 255H</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Next-gen AI-ready processor with NPU delivering up to 13 TOPS.
                  Experience 18% better performance than previous generation.
                </p>
              </div>
            </div>

            {/* NVMe Storage */}
            <div className="overflow-hidden rounded-xl bg-white shadow-md">
              <img
                src="/ebay-deutch/3-NVMe.png"
                alt="NVMe Storage"
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">1TB NVMe Gen4 SSD</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Ultra-fast storage with expandable slot for up to 2TB additional storage.
                  32GB LPDDR5X RAM for seamless multitasking.
                </p>
              </div>
            </div>

            {/* RTX 5050 */}
            <div className="overflow-hidden rounded-xl bg-white shadow-md">
              <img
                src="/ebay-deutch/4-RTX5050.png"
                alt="NVIDIA RTX 5050"
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">NVIDIA GeForce RTX 5050</h3>
                <p className="mt-1 text-sm text-gray-600">
                  8GB GDDR7 graphics with DLSS 4, Multi Frame Generation,
                  and Full Ray Tracing with Neural Rendering.
                </p>
              </div>
            </div>

            {/* Ultra Portable */}
            <div className="overflow-hidden rounded-xl bg-white shadow-md">
              <img
                src="/ebay-deutch/5-ultra-portable.png"
                alt="Ultra Portable"
                className="h-48 w-full object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">Ultra-Light 1.479kg</h3>
                <p className="mt-1 text-sm text-gray-600">
                  Remarkably light for a 17&quot; laptop. Magnesium alloy body with
                  MIL-STD-810H military-grade durability certification.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Display Section */}
        <section className="bg-[#1a1a1a] px-8 py-12 text-white">
          <div className="flex flex-col items-center gap-8 md:flex-row">
            <div className="flex-1">
              <h2 className="text-2xl font-bold">Stunning 17&quot; WQXGA Display</h2>
              <ul className="mt-4 space-y-2 text-gray-300">
                <li>• 2560 x 1600 resolution with 16:10 aspect ratio</li>
                <li>• 144Hz variable refresh rate (31-144Hz VRR)</li>
                <li>• DCI-P3 99% color gamut coverage</li>
                <li>• 400 nits brightness with anti-glare coating</li>
                <li>• 178° wide viewing angle IPS panel</li>
              </ul>
            </div>
            <div className="flex-1">
              <img
                src="/ebay-deutch/6-display.png"
                alt="Display"
                className="rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* Audio Section */}
        <section className="bg-white px-8 py-12">
          <div className="flex flex-col items-center gap-8 md:flex-row-reverse">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900">Dolby Atmos Audio</h2>
              <p className="mt-4 text-gray-600">
                Immerse yourself in 360° spatial sound with quad speakers delivering
                12W total output (3W x 4). Experience cinema-quality audio for
                entertainment, gaming, and video conferencing.
              </p>
              <div className="mt-4 flex gap-4">
                <span className="rounded-full bg-[#A50034] px-3 py-1 text-sm text-white">
                  Dolby Atmos
                </span>
                <span className="rounded-full bg-gray-200 px-3 py-1 text-sm text-gray-700">
                  HD Audio
                </span>
              </div>
            </div>
            <div className="flex-1">
              <img
                src="/ebay-deutch/7-dolby.png"
                alt="Dolby Atmos"
                className="rounded-lg"
              />
            </div>
          </div>
        </section>

        {/* AI Features Section */}
        <section className="bg-gradient-to-r from-[#A50034] to-[#c71b4a] px-8 py-12 text-white">
          <div className="flex flex-col items-center gap-8 md:flex-row">
            <div className="flex-1">
              <img
                src="/ebay-deutch/8-copilot.png"
                alt="Microsoft Copilot"
                className="rounded-lg"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold">AI-Powered Productivity</h2>
              <p className="mt-4 opacity-90">
                Built-in Microsoft Copilot and LG&apos;s Hybrid AI technology.
                Enjoy on-device AI features like Time Travel screen capture,
                smart search, and document summarization - even offline.
              </p>
              <ul className="mt-4 space-y-1 text-sm opacity-80">
                <li>✓ 1 Year Free gram chat Cloud (GPT-4o)</li>
                <li>✓ On-device AI with NPU acceleration</li>
                <li>✓ Windows + C for instant Copilot access</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Specs Table */}
        <section className="bg-[#f5f5f5] px-8 py-12">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
            <span className="border-b-4 border-[#A50034] pb-2">Specifications</span>
          </h2>
          <div className="overflow-hidden rounded-xl bg-white shadow-md">
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Display</td>
                  <td className="px-4 py-3 text-gray-600">17&quot; WQXGA (2560x1600), IPS, 144Hz VRR</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Processor</td>
                  <td className="px-4 py-3 text-gray-600">Intel® Core™ Ultra 7 255H</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Graphics</td>
                  <td className="px-4 py-3 text-gray-600">NVIDIA GeForce RTX 5050 (8GB GDDR7)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Memory</td>
                  <td className="px-4 py-3 text-gray-600">32GB LPDDR5X</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Storage</td>
                  <td className="px-4 py-3 text-gray-600">1TB NVMe Gen4 (expandable up to 2TB)</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Battery</td>
                  <td className="px-4 py-3 text-gray-600">90Wh, Up to 27 hours</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Weight</td>
                  <td className="px-4 py-3 text-gray-600">1.479kg</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">Ports</td>
                  <td className="px-4 py-3 text-gray-600">2x Thunderbolt 4, 2x USB 3.2, HDMI, Audio Jack</td>
                </tr>
                <tr>
                  <td className="bg-gray-50 px-4 py-3 font-medium text-gray-700">OS</td>
                  <td className="px-4 py-3 text-gray-600">Windows 11 Home</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Warranty Section */}
        <section className="bg-white px-8 py-12">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-900">
            <span className="border-b-4 border-[#A50034] pb-2">Warranty & Support</span>
          </h2>
          <div className="mx-auto max-w-2xl rounded-xl border-2 border-[#A50034] bg-gradient-to-r from-[#fff5f7] to-white p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#A50034] text-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">12-Month Comprehensive Warranty</h3>
                <p className="mt-2 text-gray-600">
                  Your LG gram Pro is backed by our comprehensive 12-month warranty covering both
                  labour and parts. This ensures complete peace of mind with full protection against
                  manufacturing defects. Our dedicated support team is available to assist you with
                  any technical issues, repairs, or replacements during the warranty period.
                </p>
                <div className="mt-4 flex gap-4 text-sm">
                  <span className="flex items-center gap-1 text-[#A50034]">
                    <span className="font-semibold">Labour:</span> 12 Months
                  </span>
                  <span className="flex items-center gap-1 text-[#A50034]">
                    <span className="font-semibold">Parts:</span> 12 Months
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Notice Section */}
        <section className="bg-[#f8f9fa] px-8 py-12">
          <h2 className="mb-8 text-center text-2xl font-bold text-gray-900">
            <span className="border-b-4 border-[#A50034] pb-2">Legal Notice</span>
          </h2>
          <div className="mx-auto max-w-3xl space-y-6">
            {/* Compliance Certifications */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Compliance & Certifications</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    This product is CE certified for European markets, FCC compliant for North America,
                    and Energy Star certified for energy efficiency. It meets all applicable safety
                    standards including IEC 62368-1, UL certification, and German TÜV approval.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">CE</span>
                    <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">FCC</span>
                    <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">Energy Star</span>
                    <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">TÜV</span>
                    <span className="rounded bg-gray-100 px-2 py-1 text-xs font-medium text-gray-700">RoHS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Trademark Notice */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-purple-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Trademark Information</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    LG and the LG logo are registered trademarks of LG Corp. Intel, Intel Core, and Intel
                    Core Ultra are trademarks of Intel Corporation. NVIDIA, GeForce, RTX, and DLSS are
                    trademarks of NVIDIA Corporation. Microsoft, Windows, and Copilot are trademarks of
                    Microsoft Corporation. Dolby and Dolby Atmos are trademarks of Dolby Laboratories.
                  </p>
                </div>
              </div>
            </div>

            {/* Product Disclaimer */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Product Disclaimer</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    Specifications, features, and availability are subject to change without notice.
                    Images shown are for illustration purposes only and may differ from actual product.
                    Battery life varies depending on usage patterns, settings, and environmental conditions.
                    Performance benchmarks are based on internal testing under controlled conditions.
                  </p>
                </div>
              </div>
            </div>

            {/* Environmental Notice */}
            <div className="rounded-xl bg-white p-6 shadow-sm">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Environmental Responsibility</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    This product complies with WEEE (Waste Electrical and Electronic Equipment) directive.
                    Please dispose of electronic equipment responsibly at designated collection points.
                    Packaging materials are recyclable. LG is committed to reducing environmental impact
                    through sustainable manufacturing practices and product lifecycle management.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Legal Footer */}
        <section className="bg-gray-100 px-8 py-6">
          <p className="text-center text-xs text-gray-500">
            © 2025 LG Electronics. All rights reserved. Specifications are subject to change
            without notice. Images are for illustration purposes only. Actual product may vary.
          </p>
        </section>
      </div>
    </div>
  );
}
