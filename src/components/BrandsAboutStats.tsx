import { useEffect, useRef, useState } from 'react';
import { SITE_DATA } from '../data/site';
import { Eyebrow, SafeImage } from './BrandUI';

/* 6) THƯƠNG HIỆU ĐỒNG HÀNH */
export function BrandsSection() {
  return (
    <section aria-label="Thương hiệu đồng hành" className="w-full bg-white py-[60px]">
      <div className="site-container reveal">
        <div className="text-center">
          <Eyebrow text={SITE_DATA.brands.eyebrow} center suffix />
          <h2 className="mt-1.5 text-[24px] sm:text-[30px] font-extrabold uppercase tracking-[-0.01em] text-[#1B1B1B]">
            {SITE_DATA.brands.title}
          </h2>
        </div>

        <div className="mt-[34px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center justify-items-center gap-8 lg:gap-4">
          {SITE_DATA.brands.items.map((brand) => (
            <div
              key={brand.name}
              className="stagger-item flex h-[56px] w-full items-center justify-center px-2 opacity-90 hover:opacity-100 hover:scale-105 transition-all"
            >
              <SafeImage
                src={brand.image}
                alt={brand.alt}
                height={45}
                className="max-h-[45px] w-auto object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7) VỀ AUTO 365 CỦ CHI — full-bleed height 467px desktop */
export function AboutSection() {
  return (
    <section
      id="gioi-thieu"
      className="relative w-full overflow-hidden bg-[#F3F4F6] lg:h-[467px] scroll-mt-[100px]"
    >
      {/* Subtle large white diagonal shapes on left half */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute inset-y-0 left-0 w-[62%] pointer-events-none"
        style={{
          background:
            'linear-gradient(112deg, #F5F5F7 0%, #FFFFFF 36%, #F1F2F6 54%, #FFFFFF 76%, transparent 100%)',
        }}
      />

      {/* Right 52% full-bleed garage photo with smooth left horizontal fade mask */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[52%]">
        <SafeImage
          src={SITE_DATA.about.image}
          alt={SITE_DATA.about.imageAlt}
          className="h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-44 pointer-events-none"
          style={{
            background:
              'linear-gradient(to right, #FFFFFF 0%, rgba(255,255,255,0.92) 32%, rgba(255,255,255,0.4) 68%, transparent 100%)',
          }}
        />
      </div>

      {/* Tablet / Mobile top photo */}
      <div className="lg:hidden w-full h-[260px] sm:h-[320px] overflow-hidden">
        <SafeImage
          src={SITE_DATA.about.image}
          alt={SITE_DATA.about.imageAlt}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Left text container */}
      <div className="site-container relative z-10 h-full flex items-center py-10 lg:py-0 reveal">
        <div className="w-full lg:max-w-[480px]">
          <Eyebrow
            text={SITE_DATA.about.eyebrowRest}
            prefixDark
            prefixText={SITE_DATA.about.eyebrowPrefix}
          />
          <h2 className="mt-2 text-[24px] sm:text-[30px] font-extrabold uppercase leading-[1.2] text-[#1B1B1B] tracking-[-0.01em] text-balance">
            {SITE_DATA.about.title}
          </h2>
          <p className="mt-2 text-[13.5px] font-bold text-[#1B1B1B]">
            {SITE_DATA.about.subtitle}
          </p>

          <div className="mt-3.5 space-y-3 text-[12.5px] leading-[1.7] text-[#555555]">
            {SITE_DATA.about.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>

          <div className="mt-6">
            <a
              href="#du-an"
              className="btn-slant h-[40px] w-[134px] text-[13px] tracking-[0.03em]"
            >
              {SITE_DATA.about.ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 8) STATS — bg #F4F4F4, height ≈ 233px, 4 white cards with count-up for 2019 */
export function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [year, setYear] = useState(2019);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const start = 2000;
          const target = 2019;
          const duration = 900;
          const t0 = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - t0) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setYear(Math.round(start + (target - start) * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Thông số nổi bật"
      className="w-full bg-[#F4F4F4] py-12 lg:py-0 lg:h-[233px] flex items-center"
    >
      <div className="site-container reveal">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[14px] sm:gap-[20px]">
          {SITE_DATA.stats.map((stat) => (
            <div
              key={stat.value}
              className="stagger-item flex h-[95px] flex-col items-center justify-center rounded-[10px] bg-white px-4 text-center shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:-translate-y-1 hover:shadow-[0_12px_26px_rgba(3,6,185,0.12)] transition-all"
            >
              <div
                className={`text-[24px] sm:text-[28px] font-extrabold leading-tight tracking-tight tabular-nums ${
                  stat.highlight ? 'text-[#0306B9]' : 'text-[#1B1B1B]'
                }`}
              >
                {stat.highlight ? year : stat.value}
              </div>
              <div className="mt-1 text-[12px] sm:text-[13px] font-medium text-[#555555]">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
