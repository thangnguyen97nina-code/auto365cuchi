import React, { useRef, useState } from 'react';
import { Phone, ChevronRight, ArrowLeft, ArrowRight } from 'lucide-react';
import { SITE_DATA } from '../data/site';
import { Eyebrow, SafeImage } from './BrandUI';

/* 10) CTA BANNER — full-bleed height 417px desktop */
export function CtaBanner() {
  return (
    <section
      aria-label="Liên hệ nâng cấp xe hơi chuyên nghiệp"
      className="relative w-full overflow-hidden cta-carbon-bg hero-sweep text-white lg:h-[417px]"
    >
      {/* Ambient pulsing blue floor glow */}
      <div
        aria-hidden="true"
        className="glow-pulse pointer-events-none absolute left-[18%] bottom-[-70px] h-[180px] w-[520px] rounded-full blur-[75px]"
        style={{ background: 'rgba(3, 6, 185, 0.7)' }}
      />

      {/* Desktop Left full-bleed car + parts composite (already blue-recolored) */}
      <div className="hidden lg:block absolute inset-y-0 left-0 w-[59%] pointer-events-none select-none">
        <SafeImage
          src={SITE_DATA.ctaBanner.leftImage}
          alt={SITE_DATA.ctaBanner.leftImageAlt}
          className="h-full w-full object-cover object-right-bottom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 w-24"
          style={{
            background:
              'linear-gradient(to left, #09090b 0%, rgba(9,9,11,0.5) 55%, transparent 100%)',
          }}
        />
      </div>

      {/* Right Content (top on mobile/tablet) */}
      <div className="site-container relative z-10 h-full flex items-center justify-end py-10 lg:py-0 reveal">
        <div className="w-full lg:w-[44%] lg:max-w-[430px]">
          <span className="inline-flex h-[28px] items-center bg-brand-grad px-4 font-exo italic text-[13.5px] font-extrabold uppercase tracking-[0.04em] text-white"
            style={{ clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)' }}
          >
            {SITE_DATA.ctaBanner.pillLabel}
          </span>

          <h2 className="mt-3 font-exo font-extrabold uppercase leading-[1.06] tracking-[0.01em] text-[32px] sm:text-[40px] lg:text-[44px]">
            <span className="block text-grad-dark">{SITE_DATA.ctaBanner.titleLine1}</span>
            <span className="block text-white">{SITE_DATA.ctaBanner.titleLine2}</span>
          </h2>

          <p className="mt-3 text-[13.5px] sm:text-[14px] leading-[1.6] text-[#DDDDDD] max-w-[420px]">
            {SITE_DATA.ctaBanner.desc}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <a
              href={SITE_DATA.brand.hotlineHref}
              className="inline-flex items-center gap-3 group"
            >
              <span className="flex h-[44px] w-[44px] items-center justify-center rounded-full bg-brand-grad border-2 border-white text-white shadow-lg group-hover:scale-105 transition-transform">
                <Phone className="h-4.5 w-4.5 fill-current" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[12.5px] text-white/85">
                  {SITE_DATA.ctaBanner.consultLabel}
                </span>
                <span className="font-exo italic font-extrabold text-[22px] sm:text-[24px] tracking-[0.03em] text-white tabular-nums">
                  {SITE_DATA.brand.hotlineDisplay}
                </span>
              </span>
            </a>

            {/* 3 White Round Social Icons: Facebook, TikTok, Instagram */}
            <div className="flex items-center gap-2.5">
              <a
                href="#lien-he"
                aria-label="Facebook Auto 365 Củ Chi"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-white text-[#141414] hover:bg-[#E9EAFD] hover:text-[#0306B9] transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a
                href="#lien-he"
                aria-label="TikTok Auto 365 Củ Chi"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-white text-[#141414] hover:bg-[#E9EAFD] hover:text-[#0306B9] transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
                </svg>
              </a>
              <a
                href="#lien-he"
                aria-label="Instagram Auto 365 Củ Chi"
                className="flex h-[28px] w-[28px] items-center justify-center rounded-full bg-white text-[#141414] hover:bg-[#E9EAFD] hover:text-[#0306B9] transition-colors"
              >
                <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Tablet / Mobile car composite below text */}
      <div className="lg:hidden w-full bg-[#09090b]">
        <SafeImage
          src={SITE_DATA.ctaBanner.leftImage}
          alt={SITE_DATA.ctaBanner.leftImageAlt}
          className="w-full h-auto max-h-[340px] object-cover object-center"
        />
      </div>
    </section>
  );
}

/* 11) HIỆU QUẢ THỰC TẾ — Interactive Before / After Comparison Slider */
export function CompareSection() {
  const [activeTabId, setActiveTabId] = useState(SITE_DATA.compare.tabs[0].id);
  const [position, setPosition] = useState(48);
  const draggingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeTab =
    SITE_DATA.compare.tabs.find((t) => t.id === activeTabId) ||
    SITE_DATA.compare.tabs[0];

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section id="hieu-qua" className="w-full bg-white py-[60px] scroll-mt-[100px]">
      <div className="site-container reveal">
        {/* Header + Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <Eyebrow text={SITE_DATA.compare.eyebrow} />
            <h2 className="mt-1.5 text-[24px] sm:text-[30px] font-extrabold uppercase leading-[1.18] tracking-[-0.01em]">
              <span className="block text-[#1B1B1B]">{SITE_DATA.compare.titleLine1}</span>
              <span className="block text-[#0306B9]">{SITE_DATA.compare.titleLine2}</span>
            </h2>
          </div>

          <div
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
            role="tablist"
            aria-label="Chọn hạng mục so sánh trước và sau"
          >
            {SITE_DATA.compare.tabs.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTabId(tab.id);
                    setPosition(48);
                  }}
                  className={`h-[34px] rounded-[6px] px-3.5 text-[13px] whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand-grad font-bold text-white shadow-[0_4px_12px_-4px_rgba(3,6,185,0.5)]'
                      : 'border border-[#E5E5E5] bg-white font-medium text-[#333] hover:border-[#0306B9] hover:text-[#0306B9]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <ChevronRight className="hidden sm:block h-4 w-4 text-[#888] shrink-0" aria-hidden="true" />
          </div>
        </div>

        {/* Outer 1.5px Blue Outline Wrapper */}
        <div className="mt-[28px] rounded-[14px] border-[1.5px] border-[#0306B9] p-[4px] bg-white shadow-sm">
          <div
            ref={containerRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="relative h-[260px] sm:h-[360px] lg:h-[429px] w-full overflow-hidden rounded-[10px] select-none touch-none cursor-ew-resize bg-[#111]"
          >
            {/* RIGHT / BEFORE Layer (full frame base) */}
            <div key={`before-${activeTab.id}`} className="anim-crossfade absolute inset-0">
              <SafeImage
                src={activeTab.image}
                alt={`${activeTab.beforeTitle} — trước khi thực hiện`}
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'rgba(15,18,24,0.18)',
                }}
              />
              {/* Apply filter directly via overlay image copy for clean cross-browser sharpness */}
              <img
                src={activeTab.image}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover pointer-events-none"
                style={{ filter: activeTab.beforeFilter }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 42%, rgba(0,0,0,0.12) 100%)',
                }}
              />
            </div>

            {/* LEFT / AFTER Layer (clipped dynamically by slider position) */}
            <div
              key={`after-${activeTab.id}`}
              className="anim-crossfade absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={activeTab.image}
                alt={`${activeTab.afterTitle} — sau khi nâng cấp`}
                className="h-full w-full object-cover"
                style={{ filter: activeTab.afterFilter }}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.1) 42%, rgba(0,0,0,0.08) 100%)',
                }}
              />
            </div>

            {/* Top Pills */}
            <div className="pointer-events-none absolute left-3 top-3 sm:left-4 sm:top-4 z-10">
              <span className="inline-flex h-[28px] items-center rounded-full bg-brand-grad px-3.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                {activeTab.afterPill}
              </span>
            </div>
            <div className="pointer-events-none absolute right-3 top-3 sm:right-4 sm:top-4 z-10">
              <span className="inline-flex h-[28px] items-center rounded-full bg-[#111]/90 px-3.5 text-[11px] font-extrabold uppercase tracking-wider text-white shadow">
                {activeTab.beforePill}
              </span>
            </div>

            {/* Bottom Captions */}
            <div className="pointer-events-none absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-10 max-w-[44%] text-left">
              <h3 className="text-[14px] sm:text-[19px] font-bold text-white leading-snug drop-shadow">
                {activeTab.afterTitle}
              </h3>
              <p className="mt-0.5 hidden sm:block text-[12px] text-white/90 leading-snug max-w-[360px] drop-shadow">
                {activeTab.afterDesc}
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-3 right-3 sm:bottom-5 sm:right-5 z-10 max-w-[44%] text-right">
              <h3 className="text-[14px] sm:text-[19px] font-bold text-white leading-snug drop-shadow">
                {activeTab.beforeTitle}
              </h3>
              <p className="mt-0.5 hidden sm:block text-[12px] text-white/90 leading-snug max-w-[360px] ml-auto drop-shadow">
                {activeTab.beforeDesc}
              </p>
            </div>

            {/* Divider Line + 44px Handle */}
            <div
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
              style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
            />
            <button
              type="button"
              role="slider"
              aria-label="Kéo để so sánh trước và sau khi nâng cấp"
              aria-valuemin={4}
              aria-valuemax={96}
              aria-valuenow={Math.round(position)}
              tabIndex={0}
              onKeyDown={handleKeyDown}
              className="absolute top-1/2 z-30 flex h-[44px] w-[44px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-black/35 text-white backdrop-blur-xs shadow-lg cursor-ew-resize hover:bg-brand-grad transition-colors focus-visible:outline-2"
              style={{ left: `${position}%` }}
            >
              <ArrowLeft className="h-3.5 w-3.5 -mr-0.5" />
              <ArrowRight className="h-3.5 w-3.5 -ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
