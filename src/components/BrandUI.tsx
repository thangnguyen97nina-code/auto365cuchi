import React, { useEffect, useState } from 'react';
import { ShieldCheck, X, Phone, CheckCircle2, ImageOff } from 'lucide-react';
import { SITE_DATA } from '../data/site';

/* Brand Logo rebuilt cleanly in vector text with #0306B9 -> #2B3CF2 blue gradient on "365" */
export function BrandLogo({
  variant = 'dark',
  compact = false,
  className = '',
}: {
  variant?: 'dark' | 'white';
  compact?: boolean;
  className?: string;
}) {
  const isWhite = variant === 'white';
  return (
    <div className={`inline-flex flex-col leading-none select-none ${className}`}>
      <div
        className={`font-exo italic font-extrabold tracking-[0.04em] flex items-baseline whitespace-nowrap ${
          compact ? 'text-[17px]' : 'text-[23px] sm:text-[26px]'
        }`}
      >
        <span className={isWhite ? 'text-white' : 'text-[#1B1B1B]'}>AUTO</span>
        <span className={isWhite ? 'text-grad-dark mx-[1px]' : 'text-grad-light mx-[1px]'}>
          365
        </span>
        {!compact && (
          <span className={`${isWhite ? 'text-white' : 'text-[#1B1B1B]'} ml-[4px]`}>
            CỦ CHI
          </span>
        )}
      </div>
      {!compact && (
        <span
          className={`text-[9.5px] font-bold tracking-[0.14em] uppercase mt-[3px] whitespace-nowrap ${
            isWhite ? 'text-white/80' : 'text-[#444]'
          }`}
        >
          {SITE_DATA.brand.tagline}
        </span>
      )}
    </div>
  );
}


/* Tagline fitted to the exact width of the logo above (SVG textLength = even letter-spacing,
   no ugly word gaps). tone: dark text on light bg / light text on dark bg */
export function FittedTagline({
  text,
  tone = 'dark',
  className = '',
}: {
  text: string;
  tone?: 'dark' | 'light';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 300 14"
      className={`block h-auto w-full select-none ${className}`}
      role="img"
      aria-label={text}
    >
      <text
        x="0"
        y="11"
        textLength="300"
        lengthAdjust="spacing"
        fontFamily="Inter, system-ui, sans-serif"
        fontWeight={700}
        fontSize="12"
        fill={tone === 'dark' ? '#111111' : '#FFFFFF'}
      >
        {text}
      </text>
    </svg>
  );
}

/* AUTOBOT horizontal lockup: symbol on the LEFT + wordmark on the RIGHT.
   Everything is sized in "em" (1em = symbol height) so one font-size scales the whole lockup.
   tone="dark"  -> turns the white artwork black (for white backgrounds)
   tone="light" -> keeps the original white artwork (for dark backgrounds) */
export function AutobotLockup({
  tone = 'dark',
  markHeight,
  hideTextXs = false,
  className = '',
}: {
  tone?: 'dark' | 'light';
  markHeight?: number;
  hideTextXs?: boolean;
  className?: string;
}) {
  const { url, alt, markSrc, textSrc } = SITE_DATA.brand.secondLogo;
  const filter = tone === 'dark' ? { filter: 'brightness(0)' } : undefined;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={alt}
      className={`inline-flex shrink-0 items-center leading-none transition-opacity duration-200 hover:opacity-80 ${className}`}
      style={{ gap: '0.34em', ...(markHeight ? { fontSize: markHeight } : {}) }}
    >
      <img
        src={markSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        style={{ height: '1em', width: 'auto', display: 'block', ...filter }}
      />
      <img
        src={textSrc}
        alt={alt}
        draggable={false}
        className={hideTextXs ? 'ab-text-xs' : ''}
        style={{ height: '0.46em', width: 'auto', ...filter }}
      />
    </a>
  );
}

/* Section eyebrow with ">>" blue icon */
export function Eyebrow({
  text,
  center = false,
  suffix = false,
  prefixDark = false,
  prefixText,
}: {
  text: string;
  center?: boolean;
  suffix?: boolean;
  prefixDark?: boolean;
  prefixText?: string;
}) {
  return (
    <div
      className={`inline-flex items-center gap-1.5 text-[12px] font-extrabold tracking-[0.12em] uppercase ${
        center ? 'justify-center' : ''
      }`}
    >
      <span className="text-[#0306B9] font-extrabold tracking-[-0.08em]" aria-hidden="true">
        »
      </span>
      {prefixDark && prefixText ? (
        <span>
          <span className="text-[#0306B9]">{prefixText} </span>
          <span className="text-[#1B1B1B]">{text}</span>
        </span>
      ) : (
        <span className="text-[#0306B9]">{text}</span>
      )}
      {suffix && (
        <span className="text-[#0306B9] font-extrabold tracking-[-0.08em]" aria-hidden="true">
          «
        </span>
      )}
    </div>
  );
}

/* Parallelogram gradient icon before product group titles */
export function GroupBadgeIcon() {
  return (
    <span className="group-badge-icon" aria-hidden="true">
      <span className="group-badge-main" />
      <span className="group-badge-stripe" />
    </span>
  );
}

/* Safe image with graceful neutral placeholder fallback (Zero-Broken-Image Policy) */
export function SafeImage({
  src,
  alt,
  className = '',
  width,
  height,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    const filename = src.split('/').pop() || src;
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E5E7EB] text-[#6B7280] text-center p-3 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 mb-1 opacity-60" />
        <span className="text-[11px] font-medium break-all">{filename}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/* Hook for scroll reveal fade-up (24px / 600ms, once) */
export function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.reveal'));
    if (!elements.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* Modal: Tra cứu bảo hành điện tử */
export function WarrantyModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [phone, setPhone] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) {
      setResult(null);
      setError(null);
    }
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 9) {
      setError('Vui lòng nhập số điện thoại hoặc biển số xe hợp lệ.');
      setResult(null);
      return;
    }
    setError(null);
    setResult(
      `Hệ thống đã ghi nhận yêu cầu tra cứu cho "${phone.trim()}". Vui lòng gọi Hotline ${SITE_DATA.brand.hotlineDisplay} hoặc kiểm tra trực tiếp trên hệ thống bảo hành điện tử GTR Việt Nam.`
    );
  };

  return (
    <div
      className="anim-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="warranty-modal-title"
      onClick={onClose}
    >
      <div
        className="anim-modal relative w-full max-w-md rounded-xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng hộp thoại tra cứu bảo hành"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-[#555] hover:bg-[#F4F4F4]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-grad text-white">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h3 id="warranty-modal-title" className="text-[18px] font-extrabold text-[#1B1B1B]">
              Tra cứu bảo hành điện tử
            </h3>
            <p className="text-[12.5px] text-[#555]">
              Áp dụng toàn hệ thống Auto365 &amp; GTR Việt Nam
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="warranty-phone"
              className="mb-1.5 block text-[13px] font-semibold text-[#222]"
            >
              Số điện thoại hoặc biển số xe
            </label>
            <input
              id="warranty-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Ví dụ: 0921365365"
              className="h-11 w-full rounded-md border border-[#DDD] px-3.5 text-[14px] text-[#1B1B1B] focus:border-[#0306B9] focus:outline-none"
            />
          </div>

          {error && <p className="text-[12.5px] font-medium text-[#B91C1C]">{error}</p>}

          {result && (
            <div className="flex items-start gap-2.5 rounded-lg bg-[#E9EAFD] p-3.5 text-[13px] text-[#1B1B1B]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0306B9]" />
              <span>{result}</span>
            </div>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button type="submit" className="btn-slant h-10 flex-1 text-[13px] tracking-wide">
              Kiểm tra ngay
            </button>
            <a
              href={SITE_DATA.brand.hotlineHref}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-[#DDD] px-4 text-[13px] font-bold text-[#1B1B1B] hover:border-[#0306B9] hover:text-[#0306B9]"
            >
              <Phone className="h-4 w-4" />
              Gọi hotline
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

/* Generic Detail Modal for products, projects, services, and news */
export interface DetailModalContent {
  category: string;
  title: string;
  image?: string;
  description: string;
  bullets?: string[];
  ctaHref?: string;
}

export function DetailModal({
  item,
  onClose,
}: {
  item: DetailModalContent | null;
  onClose: () => void;
}) {
  if (!item) return null;

  return (
    <div
      className="anim-backdrop fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="anim-modal relative w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng cửa sổ chi tiết"
          className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#222] shadow hover:bg-white"
        >
          <X className="h-5 w-5" />
        </button>

        {item.image && (
          <div className="h-52 w-full bg-[#F4F4F4] overflow-hidden">
            <SafeImage
              src={item.image}
              alt={item.title}
              className="h-full w-full object-contain bg-white"
            />
          </div>
        )}

        <div className="p-6">
          <div className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0306B9]">
            {item.category}
          </div>
          <h3 id="detail-modal-title" className="mt-1 text-[20px] font-extrabold text-[#1B1B1B]">
            {item.title}
          </h3>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#555]">{item.description}</p>

          {item.bullets && item.bullets.length > 0 && (
            <ul className="mt-4 space-y-1.5 border-t border-[#EEE] pt-3.5 text-[13px] text-[#333]">
              {item.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0306B9]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={item.ctaHref || SITE_DATA.brand.hotlineHref}
              className="btn-slant h-10 px-6 text-[13px] gap-2"
            >
              <Phone className="h-4 w-4" />
              Liên hệ tư vấn {SITE_DATA.brand.hotlineDisplay}
            </a>
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-md border border-[#DDD] px-4 text-[13px] font-semibold text-[#555] hover:bg-[#F4F4F4]"
            >
              Đóng
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
