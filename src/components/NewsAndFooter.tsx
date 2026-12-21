import { useState } from 'react';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Globe,
  Hash,
  ArrowUp,
  FileSearch,
} from 'lucide-react';
import { SITE_DATA, NewsItem } from '../data/site';
import { Eyebrow, SafeImage, FittedTagline, AutobotLockup } from './BrandUI';

/* 12) TIN TỨC & SỰ KIỆN */
export function NewsSection({
  onSelectNews,
}: {
  onSelectNews: (item: NewsItem) => void;
}) {
  const [slideIdx, setSlideIdx] = useState(0);
  const articles = SITE_DATA.news.items;
  const featured = articles[slideIdx % articles.length];
  const sideItems = articles.slice(1, 4);

  const prevSlide = () =>
    setSlideIdx((i) => (i - 1 + articles.length) % articles.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % articles.length);

  return (
    <section
      id="tin-tuc"
      className="relative w-full overflow-hidden bg-[#F4F4F4] py-[60px] scroll-mt-[100px]"
    >
      {/* Faint diagonal white shape */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0.15) 35%, transparent 55%, rgba(255,255,255,0.5) 100%)',
        }}
      />
      {/* Top-right dotted pattern */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[140px] w-[260px] news-dots-bg opacity-80"
      />

      <div className="site-container relative z-10 reveal">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Eyebrow text={SITE_DATA.news.eyebrow} />
            <h2 className="mt-1.5 text-[24px] sm:text-[30px] font-extrabold uppercase leading-[1.2] text-[#1B1B1B] tracking-[-0.01em]">
              {SITE_DATA.news.title}
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[#333333]">
              {SITE_DATA.news.subtitle}
            </p>
          </div>
          <a
            href="#tin-tuc"
            onClick={(e) => {
              e.preventDefault();
              onSelectNews(featured);
            }}
            className="btn-slant h-[40px] w-[144px] text-[13px] tracking-[0.03em] shrink-0"
          >
            {SITE_DATA.news.ctaLabel}
          </a>
        </div>

        {/* 2-Column Layout: Left featured slider (519) + Right 3 stacked cards */}
        <div className="mt-[28px] grid grid-cols-1 lg:grid-cols-2 gap-[18px]">
          {/* Left Featured Slider Card */}
          <article className="flex flex-col justify-between rounded-[10px] bg-white p-[10px] shadow-[0_6px_20px_rgba(0,0,0,0.05)]">
            <button
              key={featured.id}
              type="button"
              onClick={() => onSelectNews(featured)}
              className="anim-crossfade group relative block h-[220px] sm:h-[270px] w-full overflow-hidden rounded-[8px] bg-[#111] text-left cursor-pointer"
            >
              <SafeImage
                src={featured.image}
                alt={featured.alt}
                width={497}
                height={270}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.28) 52%, transparent 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="inline-flex items-center gap-1.5 text-[11.5px] italic text-white/90">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{featured.date}</span>
                </div>
                <h3 className="mt-1 text-[14.5px] sm:text-[15px] font-bold uppercase text-white line-clamp-1">
                  {featured.title}
                </h3>
              </div>
            </button>

            <div className="px-2 pt-3.5 pb-2">
              <p className="text-[13px] leading-[1.6] text-[#555] line-clamp-3">
                {featured.excerpt}
              </p>

              {/* Slider Arrows */}
              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Bài viết trước"
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-[#E2E2E2] bg-white text-[#444] hover:border-[#0306B9] hover:text-[#0306B9] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Bài viết tiếp theo"
                  className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-brand-grad text-white shadow-[0_4px_12px_-4px_rgba(3,6,185,0.5)] hover:brightness-95 transition-all cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>

          {/* Right 3 Stacked Horizontal Cards */}
          <div className="flex flex-col gap-[12px]">
            {sideItems.map((item) => (
              <article
                key={item.id}
                onClick={() => onSelectNews(item)}
                className="stagger-item group flex flex-col sm:flex-row overflow-hidden rounded-[10px] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.04)] cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(3,6,185,0.1)] sm:h-[140px]"
              >
                <div className="h-[160px] sm:h-full sm:w-[180px] shrink-0 overflow-hidden bg-[#EEE]">
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    width={180}
                    height={140}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-3.5 min-w-0">
                  <div>
                    <h3 className="text-[13px] font-extrabold uppercase text-[#1B1B1B] truncate group-hover:text-[#0306B9] transition-colors">
                      {item.title}
                    </h3>
                    <div className="mt-1 inline-flex items-center gap-1 text-[11px] italic text-[#777]">
                      <Clock className="h-3 w-3" />
                      <span>{item.date}</span>
                    </div>
                    <p className="mt-1 text-[12px] leading-[1.5] text-[#666] line-clamp-2">
                      {item.excerpt}
                    </p>
                  </div>

                  <span className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#0306B9]">
                    <span>Xem chi tiết</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      ⟶
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* 13) FOOTER — dark carbon #141414 */
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="lien-he"
      className="w-full carbon-bg text-[#DDD] pt-[70px] pb-[64px] md:pb-0 scroll-mt-[80px]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[310px_280px_180px_1fr] gap-10 lg:gap-8 pb-[48px]">
          {/* Col 1: Stacked WHITE logos (AUTO365 + tagline + AUTOBOT) + desc + button */}
          <div className="flex flex-col items-center sm:items-start">
            <div className="flex w-[220px] sm:w-[300px] flex-col items-center">
              <a
                href="#top"
                aria-label="Auto 365 Củ Chi — Trang chủ"
                className="block w-full focus-visible:outline-2"
              >
                <img
                  src={SITE_DATA.brand.topLogoWhite}
                  alt={SITE_DATA.brand.name}
                  className="block h-auto w-full object-contain"
                />
              </a>
              <div className="mt-[6px] w-full">
                <FittedTagline text={SITE_DATA.brand.tagline} tone="light" />
              </div>
              <div className="mt-[16px]">
                <AutobotLockup tone="light" className="text-[38px] sm:text-[46px]" />
              </div>
            </div>
            <p className="mt-4 w-full text-[12.5px] leading-[1.7] text-[#CCC]">
              {SITE_DATA.footer.description}
            </p>
            <div className="mt-[18px] w-full flex justify-start">
              <a
                href="#gioi-thieu"
                className="btn-slant h-[38px] w-[132px] text-[12.5px] tracking-[0.03em]"
              >
                {SITE_DATA.footer.ctaLabel}
              </a>
            </div>
          </div>

          {/* Col 2: Thông tin liên hệ */}
          <div>
            <h3 className="text-[14px] font-extrabold uppercase tracking-[0.03em] text-[#4A5BFF]">
              {SITE_DATA.footer.contactHeading}
            </h3>
            <ul className="mt-4 space-y-[14px] text-[12.5px] text-[#DDD]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4A5BFF]" />
                <span>{SITE_DATA.brand.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#4A5BFF]" />
                <a
                  href={SITE_DATA.brand.hotlineHref}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  Hotline: {SITE_DATA.brand.hotlineCompact}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#4A5BFF]" />
                <a
                  href={`mailto:${SITE_DATA.brand.email}`}
                  className="hover:text-white transition-colors"
                >
                  Email: {SITE_DATA.brand.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#4A5BFF]" />
                <span>{SITE_DATA.brand.website}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Hash className="h-4 w-4 shrink-0 text-[#4A5BFF]" />
                <span className="tabular-nums">MST: {SITE_DATA.brand.mst}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#4A5BFF]" />
                <span>Giờ mở cửa: {SITE_DATA.brand.hours}</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Chính sách */}
          <div>
            <h3 className="text-[14px] font-extrabold uppercase tracking-[0.03em] text-[#4A5BFF]">
              {SITE_DATA.footer.policiesHeading}
            </h3>
            <ul className="mt-4 space-y-[16px] text-[12.5px] text-[#DDD]">
              {SITE_DATA.footer.policies.map((policy) => (
                <li key={policy}>
                  <a href="#lien-he" className="hover:text-white transition-colors">
                    {policy}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Hỗ trợ khách hàng */}
          <div>
            <h3 className="text-[14px] font-extrabold uppercase tracking-[0.03em] text-[#4A5BFF]">
              {SITE_DATA.footer.supportHeading}
            </h3>
            <p className="mt-4 text-[12.5px] text-[#CCC]">
              {SITE_DATA.footer.supportLabel}
            </p>
            <a
              href={SITE_DATA.brand.hotlineHref}
              className="mt-1 block text-[19px] font-extrabold text-white tracking-tight tabular-nums hover:text-[#6D7BFF] transition-colors"
            >
              {SITE_DATA.brand.hotlineDisplay}
            </a>

            <a
              href={SITE_DATA.brand.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-slant mt-4 h-[38px] px-5 gap-2 text-[12.5px] tracking-[0.02em]"
            >
              <MapPin className="h-4 w-4" />
              <span>{SITE_DATA.footer.mapBtnLabel}</span>
            </a>

            {/* 5 White Social Icons */}
            <div className="mt-5 flex items-center gap-3 text-white">
              <a
                href="#lien-he"
                aria-label="Facebook"
                className="hover:text-[#6D7BFF] transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                </svg>
              </a>
              <a
                href="#lien-he"
                aria-label="Twitter"
                className="hover:text-[#6D7BFF] transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.56-1.37 1.88-2.38-.83.5-1.75.85-2.72 1.05C18.37 4.5 17.26 4 16 4c-2.35 0-4.27 1.92-4.27 4.29 0 .34.04.67.11.98C8.28 9.09 5.11 7.38 3 4.79c-.37.63-.58 1.37-.58 2.15 0 1.49.75 2.81 1.91 3.56-.71 0-1.37-.2-1.95-.5v.03c0 2.08 1.48 3.82 3.44 4.21a4.22 4.22 0 0 1-1.93.07 4.28 4.28 0 0 0 4 2.98 8.521 8.521 0 0 1-5.33 1.84c-.34 0-.68-.02-1.02-.06C3.44 20.29 5.7 21 8.12 21 16 21 20.33 14.46 20.33 8.79c0-.19 0-.37-.01-.56.84-.6 1.56-1.36 2.14-2.23Z" />
                </svg>
              </a>
              <a
                href="#lien-he"
                aria-label="Instagram"
                className="hover:text-[#6D7BFF] transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069Zm0 3.675a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                </svg>
              </a>
              <a
                href="#lien-he"
                aria-label="YouTube"
                className="hover:text-[#6D7BFF] transition-colors"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.56A3.02 3.02 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.56 9.38.56 9.38.56s7.5 0 9.38-.56a3.02 3.02 0 0 0 2.12-2.14A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                </svg>
              </a>
              <a
                href={SITE_DATA.brand.hotlineHref}
                aria-label="Gọi điện"
                className="hover:text-[#6D7BFF] transition-colors"
              >
                <Phone className="h-4 w-4 fill-current" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Divider + Centered TOP Button */}
      <div className="relative border-t border-[#333]">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Lên đầu trang"
          className="absolute left-1/2 top-0 flex h-[38px] w-[38px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-[#555] bg-[#141414] text-white hover:bg-brand-grad hover:border-transparent transition-all cursor-pointer"
        >
          <ArrowUp className="h-3.5 w-3.5 leading-none" />
          <span className="text-[7.5px] font-bold uppercase leading-none mt-[1px]">TOP</span>
        </button>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="flex h-[48px] items-center justify-center bg-[#1A1A1A] px-4 text-center text-[12px] text-[#BBB] pt-2">
        <span>
          © Copyright{' '}
          <strong className="font-bold text-[#4A5BFF]">
            {SITE_DATA.footer.copyrightBrand}
          </strong>{' '}
          .Designed by{' '}
          <strong className="font-bold text-[#4A5BFF]">
            {SITE_DATA.footer.designedBy}
          </strong>
        </span>
      </div>
    </footer>
  );
}

/* Floating Right Buttons (Desktop/Tablet) + Mobile Bottom Action Bar */
export function FloatingActions({
  onOpenWarranty,
}: {
  onOpenWarranty: () => void;
}) {
  return (
    <>
      {/* Desktop & Tablet floating right buttons */}
      <div className="hidden md:flex fixed right-4 bottom-8 z-30 flex-col gap-3">
        <a
          href={SITE_DATA.brand.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat Zalo Auto 365 Củ Chi"
          className="flex h-[48px] w-[48px] items-center justify-center rounded-full bg-[#0068FF] text-white shadow-[0_6px_18px_rgba(0,104,255,0.45)] hover:scale-105 transition-transform font-extrabold text-[11.5px] tracking-tight"
        >
          Zalo
        </a>
        <a
          href={SITE_DATA.brand.hotlineHref}
          aria-label={`Gọi ngay ${SITE_DATA.brand.hotlineDisplay}`}
          className="fab-pulse flex h-[48px] w-[48px] items-center justify-center rounded-full bg-brand-grad text-white shadow-[0_6px_18px_rgba(3,6,185,0.5)] hover:scale-105 transition-transform"
        >
          <Phone className="h-5 w-5 fill-current" />
        </a>
      </div>

      {/* Mobile fixed bottom action bar (<768px) */}
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-[#E5E5E5] bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.08)]">
        <a
          href={SITE_DATA.brand.hotlineHref}
          className="flex h-[54px] flex-col items-center justify-center gap-0.5 text-[11.5px] font-bold text-[#0306B9] border-r border-[#EEE]"
        >
          <Phone className="h-4.5 w-4.5" />
          <span>Gọi</span>
        </a>
        <a
          href={SITE_DATA.brand.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[54px] flex-col items-center justify-center gap-0.5 text-[11.5px] font-bold text-[#0068FF] border-r border-[#EEE]"
        >
          <span className="text-[12px] font-extrabold leading-none">Zalo</span>
          <span>Nhắn tin</span>
        </a>
        <button
          type="button"
          onClick={onOpenWarranty}
          className="flex h-[54px] flex-col items-center justify-center gap-0.5 bg-brand-grad text-[11.5px] font-bold text-white cursor-pointer"
        >
          <FileSearch className="h-4.5 w-4.5" />
          <span>Tra cứu BH</span>
        </button>
      </div>
    </>
  );
}
