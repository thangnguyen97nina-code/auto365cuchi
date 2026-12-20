import { Phone } from 'lucide-react';
import { SITE_DATA } from '../data/site';
import { SafeImage } from './BrandUI';

export function Hero() {
  return (
    <section
      aria-label="Giới thiệu Auto 365 Củ Chi"
      className="relative w-full overflow-hidden hero-canvas-bg hero-sweep text-white lg:h-[586px]"
    >
      {/* Subtle ambient electric-blue glow pulse behind car edge */}
      <div
        aria-hidden="true"
        className="glow-pulse hidden lg:block pointer-events-none absolute right-[12%] bottom-[-80px] h-[260px] w-[520px] rounded-full blur-[90px]"
        style={{ background: 'rgba(3, 6, 185, 0.55)' }}
      />

      {/* Desktop right-side full-bleed composite: recolored electric blue panel + garage facade + Audi RS7 */}
      <div className="hidden lg:block absolute top-0 bottom-0 right-0 w-[62%] xl:w-[60%] pointer-events-none select-none">
        <SafeImage
          src={SITE_DATA.hero.rightImage}
          alt={SITE_DATA.hero.rightImageAlt}
          loading="eager"
          className="h-full w-full object-cover object-left-bottom"
        />
        {/* Seamless dark fade into the left carbon panel */}
        <div
          className="absolute inset-y-0 left-0 w-24"
          style={{
            background:
              'linear-gradient(to right, #0e0e10 0%, rgba(14,14,16,0.65) 45%, transparent 100%)',
          }}
        />
      </div>

      {/* Content Container (left text column on desktop, stacked on mobile/tablet) */}
      <div className="site-container relative z-10 flex flex-col justify-between h-full py-10 lg:py-0">
        <div className="max-w-[460px] lg:pt-[56px] lg:pb-[44px]">
          {/* Tag with small gradient flag icon */}
          <div className="hero-enter hero-d1 inline-flex items-center gap-2 text-[14px] sm:text-[16.5px] font-extrabold tracking-[0.08em] uppercase text-white">
            <span
              className="inline-block h-[13px] w-[13px] bg-brand-grad shrink-0"
              style={{ clipPath: 'polygon(0 0, 75% 0, 100% 100%, 0 100%)' }}
              aria-hidden="true"
            />
            <span>{SITE_DATA.hero.tag}</span>
          </div>

          {/* Main Display Title — Exo 2 800 italic */}
          <h1 className="hero-enter hero-d2 mt-3 font-exo italic font-extrabold leading-[1.02] tracking-[0.04em] uppercase text-[40px] sm:text-[50px] lg:text-[62px]">
            <span className="block text-grad-dark">{SITE_DATA.hero.titleTop}</span>
            <span className="block text-white">{SITE_DATA.hero.titleBottom}</span>
          </h1>

          {/* Subtitle paragraph */}
          <p className="hero-enter hero-d3 mt-4 max-w-[410px] text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#DDDDDD]">
            {SITE_DATA.hero.description}
          </p>

          {/* 3 Chamfered Thumbnails */}
          <div className="hero-enter hero-d4 mt-5 flex items-center gap-[12px] sm:gap-[14px]">
            {SITE_DATA.hero.thumbs.map((thumb, i) => (
              <div
                key={i}
                className="group relative h-[68px] w-[90px] sm:h-[83px] sm:w-[110px] bg-white p-[2px] hero-thumb-clip shrink-0 shadow-lg transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_10px_24px_-6px_rgba(43,60,242,0.65)]"
              >
                <SafeImage
                  src={thumb.src}
                  alt={thumb.alt}
                  width={110}
                  height={83}
                  loading="eager"
                  className="h-full w-full object-cover hero-thumb-clip transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>

          {/* Slanted CTA Button */}
          <div className="hero-enter hero-d5 mt-6">
            <a
              href="#lien-he"
              className="btn-slant h-[42px] w-full sm:w-[155px] text-[13.5px] tracking-[0.03em]"
            >
              {SITE_DATA.hero.ctaLabel}
            </a>
          </div>

          {/* Bottom Hotline Block */}
          <a
            href={SITE_DATA.brand.hotlineHref}
            className="hero-enter hero-d6 mt-7 inline-flex items-center gap-3.5 group"
          >
            <span className="fab-pulse flex h-[48px] w-[48px] items-center justify-center rounded-full bg-brand-grad border-2 border-white text-white shadow-lg group-hover:scale-105 transition-transform">
              <Phone className="h-5 w-5 fill-current" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[13.5px] text-white/85">{SITE_DATA.hero.consultLabel}</span>
              <span className="font-exo italic font-extrabold text-[23px] sm:text-[26px] tracking-[0.04em] text-white tabular-nums">
                {SITE_DATA.brand.hotlineDisplay}
              </span>
            </span>
          </a>
        </div>
      </div>

      {/* Tablet / Mobile image below hero text */}
      <div className="lg:hidden relative w-full mt-2 bg-[#0c0c0e]">
        <SafeImage
          src={SITE_DATA.hero.rightImage}
          alt={SITE_DATA.hero.rightImageAlt}
          loading="eager"
          className="w-full h-auto max-h-[420px] object-cover object-left"
        />
      </div>
    </section>
  );
}
