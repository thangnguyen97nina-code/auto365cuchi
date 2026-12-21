import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Phone,
  LayoutGrid,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  FileSearch,
} from 'lucide-react';
import { SITE_DATA } from '../data/site';
import { FittedTagline, AutobotLockup } from './BrandUI';

interface HeaderProps {
  onOpenWarranty: () => void;
  onSearchSubmit: (query: string) => void;
}

export function Header({ onOpenWarranty, onSearchSubmit }: HeaderProps) {
  const [compact, setCompact] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [catOpen, setCatOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerCatOpen, setDrawerCatOpen] = useState(false);
  const [searchOverlayOpen, setSearchOverlayOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeNav, setActiveNav] = useState('#top');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sectionIds = [
      'top',
      'dich-vu',
      'san-pham',
      'gioi-thieu',
      'hieu-qua',
      'tin-tuc',
      'lien-he',
    ];
    const onScroll = () => {
      const y = window.scrollY;
      setCompact(y > 80);
      if (y <= 80) {
        setSearchOverlayOpen(false);
      }
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0
      );

      // Scroll-spy for active menu link
      const offset = y + 180;
      let current = '#top';
      for (const id of sectionIds) {
        if (id === 'top') continue;
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = `#${id}`;
        }
      }
      if (y < 240) current = '#top';
      setActiveNav(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(query);
    setSearchOverlayOpen(false);
    setDrawerOpen(false);
  };

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-[250ms] ${
        compact ? 'shadow-[0_2px_12px_rgba(0,0,0,0.08)]' : ''
      }`}
    >
      {/* ========================================================
          DESKTOP (>=1200px): Full 2-row header OR compact 64px bar
         ======================================================== */}
      <div className="hdr-desktop">
        {!compact ? (
          <>
            {/* ROW A — White, height ~108px, py-[7px] */}
            <div className="w-full bg-white py-[7px] min-h-[108px] flex items-center transition-all duration-[250ms]">
              <div className="site-container flex items-center">
                {/* 1. LOGO STACK (300px, centered column) */}
                <div className="flex w-[300px] shrink-0 flex-col items-center gap-[5px]">
                  <a
                    href="#top"
                    aria-label="Auto 365 Củ Chi — Trang chủ"
                    className="block w-[300px] focus-visible:outline-2"
                  >
                    <img
                      src={SITE_DATA.brand.topLogo}
                      alt={SITE_DATA.brand.name}
                      className="block h-auto w-[300px] object-contain"
                    />
                  </a>
                  <FittedTagline text={SITE_DATA.brand.tagline} />
                  <div className="mt-[9px]">
                    <AutobotLockup tone="dark" markHeight={44} />
                  </div>
                </div>

                {/* 2. SEARCH PILL (flex-1, ml-32px, h-46px, max-w-470px) */}
                <form
                  onSubmit={handleSearch}
                  role="search"
                  className="relative ml-[32px] flex flex-1 max-w-[470px] items-center"
                >
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={SITE_DATA.header.searchPlaceholder}
                    aria-label={SITE_DATA.header.searchPlaceholder}
                    className="h-[46px] w-full rounded-full border-[1.5px] border-[#DDDDDD] bg-white pl-[22px] pr-[50px] text-[16px] font-medium text-[#111] placeholder:text-[#9A9A9A] transition-all focus:border-[#0306B9] focus:outline-none focus:ring-[4px] focus:ring-[rgba(3,6,185,0.15)]"
                  />
                  <button
                    type="submit"
                    aria-label="Tìm kiếm"
                    className="absolute right-1.5 top-1/2 flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full text-[#444] hover:text-[#0306B9] transition-colors cursor-pointer"
                  >
                    <Search className="h-5 w-5" />
                  </button>
                </form>

                {/* 3. RIGHT CLUSTER (ml-24px): Warranty button + Hotline */}
                <div className="ml-[24px] flex items-center gap-4 shrink-0">
                  <button
                    type="button"
                    onClick={onOpenWarranty}
                    className="btn-slant-notch h-[34px] px-4 gap-1.5 text-[12.5px] font-semibold tracking-normal rounded-[2px] cursor-pointer"
                  >
                    <FileSearch className="h-3.5 w-3.5 shrink-0" />
                    <span>{SITE_DATA.header.warrantyBtn}</span>
                  </button>

                  <a
                    href={SITE_DATA.brand.hotlineHref}
                    className="flex items-center gap-2.5 shrink-0 group"
                  >
                    <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-brand-grad text-white shadow-sm group-hover:scale-105 transition-transform">
                      <Phone className="h-4 w-4 fill-current" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#777]">
                        {SITE_DATA.header.hotlineLabel}
                      </span>
                      <span className="text-[16.5px] font-extrabold text-[#1B1B1B] tracking-tight tabular-nums whitespace-nowrap">
                        {SITE_DATA.brand.hotlineDisplay}
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* ROW B — WHITE background, h-50px, 1px #E6E6E6 top line */}
            <nav
              aria-label="Menu chính"
              className="w-full bg-white h-[50px] border-t border-[#E6E6E6] flex items-center"
            >
              <div className="site-container flex items-center h-full">
                {/* Category Box (260x50, aligned with logo stack left edge) */}
                <div
                  ref={dropdownRef}
                  className="relative h-full shrink-0"
                  onMouseEnter={() => setCatOpen(true)}
                  onMouseLeave={() => setCatOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setCatOpen((v) => !v)}
                    aria-expanded={catOpen}
                    aria-haspopup="true"
                    className="flex h-full w-[260px] items-center justify-between bg-brand-grad px-4 text-[14.5px] font-extrabold uppercase tracking-[0.02em] text-white cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 whitespace-nowrap">
                      <LayoutGrid className="h-[18px] w-[18px] shrink-0" />
                      <span>{SITE_DATA.header.categoryBtn}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                        catOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {catOpen && (
                    <div className="anim-modal absolute left-0 top-full z-50 w-[260px] rounded-b-lg border border-t-0 border-[#E5E5E5] bg-white py-1.5 shadow-xl">
                      {SITE_DATA.header.categories.map((cat) => (
                        <a
                          key={cat.label}
                          href={cat.href}
                          onClick={() => setCatOpen(false)}
                          className="flex items-center justify-between px-4 py-2.5 text-[14px] font-semibold text-[#222] hover:bg-[#E9EAFD] hover:text-[#0306B9] transition-colors"
                        >
                          <span>{cat.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Main Menu (starts 40px after category box) */}
                <ul className="ml-[40px] flex flex-1 items-center justify-between gap-4 h-full">
                  {SITE_DATA.header.menu.map((item) => {
                    const isActive = activeNav === item.href;
                    return (
                      <li key={item.label} className="flex items-center h-full">
                        <a
                          href={item.href}
                          onClick={() => setActiveNav(item.href)}
                          className={`group relative py-1 text-[14.5px] font-bold uppercase tracking-[0.01em] whitespace-nowrap transition-colors ${
                            isActive
                              ? 'text-[#0306B9]'
                              : 'text-[#111111] hover:text-[#0306B9]'
                          }`}
                        >
                          {item.label}
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 right-0 -bottom-[5px] h-[2px] bg-brand-grad-h transition-transform duration-200 origin-left ${
                              isActive
                                ? 'scale-x-100'
                                : 'scale-x-0 group-hover:scale-x-100'
                            }`}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </nav>
          </>
        ) : (
          /* COMPACT STICKY BAR (height 64px): [logo | menu | search icon | hotline] */
          <div className="w-full h-[64px] bg-white flex items-center transition-all duration-[250ms]">
            <div className="site-container flex items-center justify-between gap-5">
              <a
                href="#top"
                aria-label="Auto 365 Củ Chi — Trang chủ"
                className="shrink-0 focus-visible:outline-2"
              >
                <img
                  src={SITE_DATA.brand.topLogo}
                  alt={SITE_DATA.brand.name}
                  className="block h-auto w-[190px] object-contain"
                />
              </a>

              <nav aria-label="Menu rút gọn" className="flex items-center">
                <ul className="flex items-center gap-[22px]">
                  {SITE_DATA.header.menu.map((item) => {
                    const isActive = activeNav === item.href;
                    return (
                      <li key={item.label}>
                        <a
                          href={item.href}
                          onClick={() => setActiveNav(item.href)}
                          className={`group relative py-1 text-[13.5px] font-bold uppercase whitespace-nowrap transition-colors ${
                            isActive
                              ? 'text-[#0306B9]'
                              : 'text-[#111111] hover:text-[#0306B9]'
                          }`}
                        >
                          {item.label}
                          <span
                            aria-hidden="true"
                            className={`absolute left-0 right-0 -bottom-[5px] h-[2px] bg-brand-grad-h transition-transform duration-200 origin-left ${
                              isActive
                                ? 'scale-x-100'
                                : 'scale-x-0 group-hover:scale-x-100'
                            }`}
                          />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setSearchOverlayOpen((v) => !v)}
                  aria-label="Mở tìm kiếm"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] text-[#222] hover:border-[#0306B9] hover:text-[#0306B9] transition-colors cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                </button>
                <a
                  href={SITE_DATA.brand.hotlineHref}
                  className="flex items-center gap-2 shrink-0 group"
                >
                  <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-brand-grad text-white shadow-sm group-hover:scale-105 transition-transform">
                    <Phone className="h-3.5 w-3.5 fill-current" />
                  </span>
                  <span className="text-[15.5px] font-extrabold text-[#1B1B1B] tracking-tight tabular-nums whitespace-nowrap">
                    {SITE_DATA.brand.hotlineDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================
          TABLET (768px–1199px): Row A + Row B (category box + hamburger)
         ======================================================== */}
      <div className="hdr-tablet">
        {!compact ? (
          <>
            <div className="w-full bg-white py-[8px]">
              <div className="site-container flex items-center justify-between gap-4">
                {/* Logo stack */}
                <div className="flex w-[220px] shrink-0 flex-col items-center gap-[3px]">
                  <a href="#top" aria-label="Auto 365 Củ Chi" className="block w-[220px]">
                    <img
                      src={SITE_DATA.brand.topLogo}
                      alt={SITE_DATA.brand.name}
                      className="block h-auto w-[220px] object-contain"
                    />
                  </a>
                  <FittedTagline text={SITE_DATA.brand.tagline} />
                  <div className="mt-[7px]">
                    <AutobotLockup tone="dark" markHeight={34} />
                  </div>
                </div>

                {/* Search pill */}
                <form
                  onSubmit={handleSearch}
                  role="search"
                  className="relative flex flex-1 max-w-[380px] items-center"
                >
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={SITE_DATA.header.searchPlaceholder}
                    aria-label={SITE_DATA.header.searchPlaceholder}
                    className="h-[42px] w-full rounded-full border-[1.5px] border-[#DDD] bg-white pl-[20px] pr-[46px] text-[15px] font-medium text-[#111] placeholder:text-[#9A9A9A] focus:border-[#0306B9] focus:outline-none focus:ring-[3px] focus:ring-[rgba(3,6,185,0.15)]"
                  />
                  <button
                    type="submit"
                    aria-label="Tìm kiếm"
                    className="absolute right-1 top-1/2 flex h-[36px] w-[36px] -translate-y-1/2 items-center justify-center rounded-full text-[#444] hover:text-[#0306B9] cursor-pointer"
                  >
                    <Search className="h-4.5 w-4.5" />
                  </button>
                </form>

                {/* Hotline */}
                <a
                  href={SITE_DATA.brand.hotlineHref}
                  className="flex items-center gap-2 shrink-0"
                >
                  <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-brand-grad text-white">
                    <Phone className="h-4 w-4 fill-current" />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="text-[10px] font-semibold uppercase text-[#777]">
                      {SITE_DATA.header.hotlineLabel}
                    </span>
                    <span className="text-[16px] font-extrabold text-[#1B1B1B] tabular-nums whitespace-nowrap">
                      {SITE_DATA.brand.hotlineDisplay}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <div className="w-full h-[48px] bg-white border-t border-[#E6E6E6] flex items-center">
              <div className="site-container flex items-center justify-between h-full">
                <div className="relative h-full">
                  <button
                    type="button"
                    onClick={() => setCatOpen((v) => !v)}
                    aria-expanded={catOpen}
                    className="flex h-full w-[240px] items-center justify-between bg-brand-grad px-4 text-[14px] font-extrabold uppercase text-white cursor-pointer"
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      <LayoutGrid className="h-4 w-4 shrink-0" />
                      <span>{SITE_DATA.header.categoryBtn}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform ${
                        catOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {catOpen && (
                    <div className="anim-modal absolute left-0 top-full z-50 w-[240px] rounded-b-lg border border-t-0 border-[#E5E5E5] bg-white py-1.5 shadow-xl">
                      {SITE_DATA.header.categories.map((cat) => (
                        <a
                          key={cat.label}
                          href={cat.href}
                          onClick={() => setCatOpen(false)}
                          className="flex items-center justify-between px-4 py-2.5 text-[14px] font-semibold text-[#222] hover:bg-[#E9EAFD] hover:text-[#0306B9]"
                        >
                          <span>{cat.label}</span>
                          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={onOpenWarranty}
                    className="btn-slant-notch h-[34px] px-4 gap-1.5 text-[12.5px] font-semibold rounded-[2px] cursor-pointer"
                  >
                    <FileSearch className="h-3.5 w-3.5" />
                    <span>{SITE_DATA.header.warrantyBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    aria-label="Mở menu điều hướng"
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] text-[#111] hover:bg-[#F4F4F4] cursor-pointer"
                  >
                    <Menu className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="w-full h-[64px] bg-white flex items-center">
            <div className="site-container flex items-center justify-between gap-4">
              <a href="#top" className="shrink-0" aria-label="Auto 365 Củ Chi">
                <img
                  src={SITE_DATA.brand.topLogo}
                  alt={SITE_DATA.brand.name}
                  className="block h-auto w-[180px] object-contain"
                />
              </a>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setSearchOverlayOpen((v) => !v)}
                  aria-label="Mở tìm kiếm"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E5E5] text-[#222] hover:text-[#0306B9]"
                >
                  <Search className="h-4.5 w-4.5" />
                </button>
                <a
                  href={SITE_DATA.brand.hotlineHref}
                  className="flex items-center gap-2 shrink-0"
                >
                  <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-brand-grad text-white">
                    <Phone className="h-3.5 w-3.5 fill-current" />
                  </span>
                  <span className="text-[15px] font-extrabold text-[#1B1B1B] tabular-nums whitespace-nowrap">
                    {SITE_DATA.brand.hotlineDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  aria-label="Mở menu điều hướng"
                  className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] text-[#111]"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================
          MOBILE (<768px): Single row height 60px
         ======================================================== */}
      <div className="hdr-mobile w-full h-[60px] bg-white items-center border-b border-[#EEE]">
        <div className="site-container flex items-center justify-between gap-2">
          {/* Side-by-side logos with 1px × 28px divider */}
          <div className="flex items-center gap-2.5 min-w-0">
            <a href="#top" aria-label="Auto 365 Củ Chi" className="shrink-0">
              <img
                src={SITE_DATA.brand.topLogo}
                alt={SITE_DATA.brand.name}
                className="block h-auto w-[130px] object-contain"
              />
            </a>
            <span
              className="h-[28px] w-[1px] bg-[#DDDDDD] shrink-0"
              aria-hidden="true"
            />
            <AutobotLockup tone="dark" markHeight={28} hideTextXs />
          </div>

          {/* Right icons: Search + Hotline + Hamburger */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOverlayOpen((v) => !v)}
              aria-label="Mở tìm kiếm"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#222] hover:bg-[#F4F4F4]"
            >
              <Search className="h-5 w-5" />
            </button>
            <a
              href={SITE_DATA.brand.hotlineHref}
              aria-label={`Gọi hotline ${SITE_DATA.brand.hotlineDisplay}`}
              className="flex h-9 w-9 items-center justify-center rounded-full text-white bg-brand-grad"
            >
              <Phone className="h-4 w-4 fill-current" />
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Mở menu điều hướng"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#111] hover:bg-[#F4F4F4]"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Collapsible pill search bar (for compact sticky bar & mobile) */}
      {searchOverlayOpen && (
        <div className="anim-modal border-t border-[#EEE] bg-white px-4 py-3 shadow-md">
          <form
            onSubmit={handleSearch}
            role="search"
            className="site-container relative flex items-center"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={SITE_DATA.header.searchPlaceholder}
              aria-label={SITE_DATA.header.searchPlaceholder}
              autoFocus
              className="h-[46px] w-full rounded-full border-[1.5px] border-[#0306B9] bg-white pl-[22px] pr-[52px] text-[16px] font-medium text-[#111] placeholder:text-[#9A9A9A] focus:outline-none focus:ring-[4px] focus:ring-[rgba(3,6,185,0.15)]"
            />
            <button
              type="submit"
              aria-label="Tìm kiếm"
              className="absolute right-1.5 top-1/2 flex h-[38px] w-[38px] -translate-y-1/2 items-center justify-center rounded-full text-[#0306B9] cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}

      {/* Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-transparent overflow-hidden"
      >
        <div
          className="scroll-progress-bar h-full w-full"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* ========================================================
          MOBILE / TABLET FULL-HEIGHT DRAWER
         ======================================================== */}
      {drawerOpen && (
        <div className="hdr-drawer fixed inset-0 z-50">
          <div
            className="anim-backdrop fixed inset-0 bg-black/55"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="anim-drawer relative z-10 flex h-full w-[320px] max-w-[90vw] flex-col bg-white shadow-2xl overflow-y-auto"
            aria-label="Menu điều hướng"
          >
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Đóng menu"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-[#333] hover:bg-[#F4F4F4]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Centered stacked logos */}
            <div className="flex flex-col items-center px-6 pt-10 pb-5 border-b border-[#EEE]">
              <div className="flex w-[200px] flex-col items-center gap-[4px]">
                <img
                  src={SITE_DATA.brand.topLogo}
                  alt={SITE_DATA.brand.name}
                  className="block h-auto w-[200px] object-contain"
                />
                <FittedTagline text={SITE_DATA.brand.tagline} />
                <div className="mt-[9px]">
                  <AutobotLockup tone="dark" markHeight={34} />
                </div>
              </div>

              {/* Full-width search pill */}
              <form
                onSubmit={handleSearch}
                role="search"
                className="relative mt-5 w-full"
              >
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={SITE_DATA.header.searchPlaceholder}
                  aria-label={SITE_DATA.header.searchPlaceholder}
                  className="h-[44px] w-full rounded-full border-[1.5px] border-[#DDD] bg-white pl-[18px] pr-[44px] text-[15px] font-medium text-[#111] placeholder:text-[#9A9A9A] focus:border-[#0306B9] focus:outline-none focus:ring-[3px] focus:ring-[rgba(3,6,185,0.15)]"
                />
                <button
                  type="submit"
                  aria-label="Tìm kiếm"
                  className="absolute right-1 top-1/2 flex h-[36px] w-[36px] -translate-y-1/2 items-center justify-center rounded-full text-[#444] hover:text-[#0306B9]"
                >
                  <Search className="h-4.5 w-4.5" />
                </button>
              </form>
            </div>

            {/* Category Accordion */}
            <div className="border-b border-[#EEE]">
              <button
                type="button"
                onClick={() => setDrawerCatOpen((v) => !v)}
                aria-expanded={drawerCatOpen}
                className="flex h-[50px] w-full items-center justify-between bg-brand-grad px-5 text-[14.5px] font-extrabold uppercase text-white"
              >
                <span className="flex items-center gap-2.5">
                  <LayoutGrid className="h-[18px] w-[18px]" />
                  <span>{SITE_DATA.header.categoryBtn}</span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    drawerCatOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {drawerCatOpen && (
                <div className="bg-[#FAFAFF] divide-y divide-[#ECECFE]">
                  {SITE_DATA.header.categories.map((cat) => (
                    <a
                      key={cat.label}
                      href={cat.href}
                      onClick={() => setDrawerOpen(false)}
                      className="flex h-[46px] items-center justify-between px-6 text-[14.5px] font-semibold text-[#222] hover:bg-[#E9EAFD] hover:text-[#0306B9]"
                    >
                      <span>{cat.label}</span>
                      <ChevronRight className="h-4 w-4 opacity-50" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Menu rows: 16px/700, 52px high, 1px dividers */}
            <nav aria-label="Liên kết menu di động" className="flex flex-col divide-y divide-[#EFEFEF]">
              {SITE_DATA.header.menu.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.href);
                    setDrawerOpen(false);
                  }}
                  className={`flex h-[52px] items-center px-5 text-[16px] font-bold uppercase transition-colors ${
                    activeNav === item.href
                      ? 'bg-[#E9EAFD] text-[#0306B9]'
                      : 'text-[#111] hover:bg-[#F6F6F6] hover:text-[#0306B9]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Bottom actions */}
            <div className="mt-auto p-5 border-t border-[#EEE] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenWarranty();
                }}
                className="btn-slant h-[44px] w-full gap-2 text-[13.5px]"
              >
                <FileSearch className="h-4 w-4" />
                {SITE_DATA.header.warrantyBtn}
              </button>
              <a
                href={SITE_DATA.brand.hotlineHref}
                className="flex h-[44px] items-center justify-center gap-2 rounded-md border-[1.5px] border-[#0306B9] text-[15px] font-extrabold text-[#0306B9] tabular-nums"
              >
                <Phone className="h-4 w-4" />
                {SITE_DATA.brand.hotlineDisplay}
              </a>
            </div>
          </aside>
        </div>
      )}
    </header>
  );
}
