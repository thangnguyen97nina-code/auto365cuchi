import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  Phone,
  LayoutGrid,
  ChevronRight,
  Menu,
  X,
  FileSearch,
} from 'lucide-react';
import { SITE_DATA } from '../data/site';
import { BrandLogo } from './BrandUI';

interface HeaderProps {
  onOpenWarranty: () => void;
  onSearchSubmit: (query: string) => void;
}

export function Header({ onOpenWarranty, onSearchSubmit }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [catOpen, setCatOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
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
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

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
    setMobileSearchOpen(false);
  };

  return (
    <header
      id="top"
      className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-[0_1px_0_rgba(0,0,0,0.06)]'
      }`}
    >
      {/* ROW A — White bar (66px desktop, slightly slimmer on scroll) */}
      <div
        className={`w-full bg-white transition-[padding] duration-200 ${
          scrolled ? 'py-1.5 lg:h-[58px]' : 'py-2 lg:h-[66px]'
        } flex items-center`}
      >
        <div className="site-container flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            className="shrink-0 focus-visible:outline-2"
            aria-label="Auto 365 Củ Chi — Trang chủ"
          >
            <BrandLogo variant="dark" />
          </a>

          {/* Desktop Search + Warranty + Hotline */}
          <div className="hidden lg:flex items-center gap-5 flex-1 justify-end">
            <form
              onSubmit={handleSearch}
              className="relative flex items-center w-full max-w-[400px]"
              role="search"
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={SITE_DATA.header.searchPlaceholder}
                aria-label={SITE_DATA.header.searchPlaceholder}
                className="h-[34px] w-full rounded-[4px] border border-[#DDDDDD] bg-white pl-3 pr-9 text-[13px] text-[#222] placeholder:text-[#999] focus:border-[#0306B9] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Tìm kiếm"
                className="absolute right-0 top-0 flex h-[34px] w-[34px] items-center justify-center text-[#555] hover:text-[#0306B9]"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            <button
              type="button"
              onClick={onOpenWarranty}
              className="btn-slant-notch h-[32px] px-4 gap-1.5 text-[12.5px] font-semibold tracking-normal rounded-[2px] cursor-pointer"
            >
              <FileSearch className="h-3.5 w-3.5" />
              <span>{SITE_DATA.header.warrantyBtn}</span>
            </button>

            <a
              href={SITE_DATA.brand.hotlineHref}
              className="flex items-center gap-2.5 shrink-0 group"
            >
              <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-brand-grad text-white shadow-sm group-hover:scale-105 transition-transform">
                <Phone className="h-4 w-4 fill-current" />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[10.5px] font-semibold uppercase tracking-wide text-[#777]">
                  {SITE_DATA.header.hotlineLabel}
                </span>
                <span className="text-[17px] font-extrabold text-[#1B1B1B] tracking-tight tabular-nums whitespace-nowrap">
                  {SITE_DATA.brand.hotlineDisplay}
                </span>
              </span>
            </a>
          </div>

          {/* Mobile / Tablet Icons */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              aria-label="Mở tìm kiếm"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#222] hover:bg-[#F4F4F4]"
            >
              <Search className="h-5 w-5" />
            </button>
            <a
              href={SITE_DATA.brand.hotlineHref}
              aria-label={`Gọi hotline ${SITE_DATA.brand.hotlineDisplay}`}
              className="flex h-11 w-11 items-center justify-center rounded-full text-white bg-brand-grad"
            >
              <Phone className="h-4 w-4 fill-current" />
            </a>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Mở menu điều hướng"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#1B1B1B] hover:bg-[#F4F4F4]"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile collapsible search */}
      {mobileSearchOpen && (
        <div className="lg:hidden border-t border-[#EEE] bg-white px-4 py-2.5">
          <form onSubmit={handleSearch} className="relative flex items-center" role="search">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={SITE_DATA.header.searchPlaceholder}
              autoFocus
              className="h-10 w-full rounded-[4px] border border-[#DDD] pl-3 pr-10 text-[14px]"
            />
            <button
              type="submit"
              aria-label="Tìm kiếm"
              className="absolute right-0 top-0 flex h-10 w-10 items-center justify-center text-[#0306B9]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* ROW B — Gray nav bar (42px desktop) */}
      <nav
        aria-label="Menu chính"
        className="hidden lg:flex w-full bg-[#F4F4F4] h-[42px] items-center border-t border-[#EAEAEA]"
      >
        <div className="site-container flex items-center h-full">
          {/* Categories dropdown trigger */}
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
              className="flex h-full w-[226px] items-center justify-between bg-brand-grad-h px-3.5 text-[13.5px] font-bold uppercase tracking-[0.02em] text-white cursor-pointer"
            >
              <span className="flex items-center gap-2 whitespace-nowrap">
                <LayoutGrid className="h-4 w-4 shrink-0" />
                <span>{SITE_DATA.header.categoryBtn}</span>
              </span>
              <ChevronRight
                className={`h-4 w-4 shrink-0 transition-transform duration-150 ${
                  catOpen ? 'rotate-90' : ''
                }`}
              />
            </button>

            {catOpen && (
              <div className="anim-modal absolute left-0 top-full z-50 w-[226px] rounded-b-lg border border-t-0 border-[#E5E5E5] bg-white py-1.5 shadow-xl">
                {SITE_DATA.header.categories.map((cat) => (
                  <a
                    key={cat.label}
                    href={cat.href}
                    onClick={() => setCatOpen(false)}
                    className="flex items-center justify-between px-4 py-2.5 text-[13.5px] font-medium text-[#222] hover:bg-[#E9EAFD] hover:text-[#0306B9] transition-colors"
                  >
                    <span>{cat.label}</span>
                    <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Primary Menu Links */}
          <ul className="flex items-center gap-[36px] ml-[36px] h-full">
            {SITE_DATA.header.menu.map((item) => {
              const isActive = activeNav === item.href;
              return (
                <li key={item.label} className="h-full flex items-center">
                  <a
                    href={item.href}
                    onClick={() => setActiveNav(item.href)}
                    className={`relative text-[14.5px] font-semibold uppercase tracking-[0.01em] whitespace-nowrap transition-colors ${
                      isActive
                        ? 'text-[#0306B9]'
                        : 'text-[#222] hover:text-[#0306B9]'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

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

      {/* Mobile / Tablet Slide Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="anim-backdrop fixed inset-0 bg-black/55"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside
            className="anim-drawer relative z-10 flex h-full w-[300px] max-w-[85vw] flex-col bg-white shadow-2xl overflow-y-auto"
            aria-label="Menu di động"
          >
            <div className="flex items-center justify-between border-b border-[#EEE] px-4 py-3.5">
              <BrandLogo variant="dark" compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Đóng menu"
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#333] hover:bg-[#F4F4F4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 space-y-1 border-b border-[#EEE]">
              {SITE_DATA.header.menu.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => {
                    setActiveNav(item.href);
                    setDrawerOpen(false);
                  }}
                  className={`flex h-11 items-center rounded-md px-3 text-[14px] font-bold uppercase ${
                    activeNav === item.href
                      ? 'bg-[#E9EAFD] text-[#0306B9]'
                      : 'text-[#222] hover:bg-[#F4F4F4]'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="p-4">
              <div className="mb-2 text-[11.5px] font-extrabold uppercase tracking-wider text-[#0306B9]">
                {SITE_DATA.header.categoryBtn}
              </div>
              <div className="space-y-0.5">
                {SITE_DATA.header.categories.map((cat) => (
                  <a
                    key={cat.label}
                    href={cat.href}
                    onClick={() => setDrawerOpen(false)}
                    className="flex h-10 items-center justify-between rounded-md px-3 text-[14px] text-[#333] hover:bg-[#E9EAFD] hover:text-[#0306B9]"
                  >
                    <span>{cat.label}</span>
                    <ChevronRight className="h-4 w-4 opacity-50" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-auto p-4 border-t border-[#EEE] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenWarranty();
                }}
                className="btn-slant h-11 w-full gap-2 text-[13px]"
              >
                <FileSearch className="h-4 w-4" />
                {SITE_DATA.header.warrantyBtn}
              </button>
              <a
                href={SITE_DATA.brand.hotlineHref}
                className="flex h-11 items-center justify-center gap-2 rounded-md border border-[#0306B9] text-[14px] font-extrabold text-[#0306B9]"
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
