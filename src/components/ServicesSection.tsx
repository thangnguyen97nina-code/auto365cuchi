import { Play } from 'lucide-react';
import { SITE_DATA, ServiceItem } from '../data/site';
import { Eyebrow, SafeImage } from './BrandUI';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [s01, s02, s03, s04, s05, s06] = SITE_DATA.services.items;

  return (
    <section id="dich-vu" className="w-full bg-white py-[56px]">
      <div className="site-container reveal">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <Eyebrow text={SITE_DATA.services.eyebrow} />
            <h2 className="mt-1.5 text-[24px] sm:text-[30px] font-extrabold uppercase leading-[1.2] text-[#1B1B1B] tracking-[-0.01em]">
              {SITE_DATA.services.title}
            </h2>
            <p className="mt-1.5 text-[13.5px] text-[#333333]">
              {SITE_DATA.services.subtitle}
            </p>
          </div>
          <a
            href="#san-pham"
            className="btn-slant h-[40px] w-[144px] text-[13px] tracking-[0.03em] shrink-0"
          >
            {SITE_DATA.services.ctaLabel}
          </a>
        </div>

        {/* Bento Collage — Exact 1060px geometry: 524 left + 10 gap + 526 right */}
        <div className="mt-[28px] grid grid-cols-1 lg:grid-cols-2 gap-[10px]">
          {/* Tile 01 (Featured Left: 524 × 378) */}
          <ServiceTile
            item={s01}
            onClick={() => onSelectService(s01)}
            className="h-[240px] sm:h-[320px] lg:h-[378px]"
            numSize="text-[36px] sm:text-[42px]"
            titleSize="text-[18px] sm:text-[20px]"
          />

          {/* Right stack: 2 top (235px) + 3 bottom (133px) */}
          <div className="flex flex-col gap-[10px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
              <ServiceTile
                item={s02}
                onClick={() => onSelectService(s02)}
                className="h-[220px] lg:h-[235px]"
                numSize="text-[30px] sm:text-[34px]"
                titleSize="text-[17px] sm:text-[18px]"
              />
              <ServiceTile
                item={s03}
                onClick={() => onSelectService(s03)}
                className="h-[220px] lg:h-[235px]"
                numSize="text-[30px] sm:text-[34px]"
                titleSize="text-[17px] sm:text-[18px]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-[10px]">
              <ServiceTile
                item={s04}
                onClick={() => onSelectService(s04)}
                className="h-[220px] sm:h-[133px]"
                numSize="text-[26px]"
                titleSize="text-[15px]"
                compact
              />
              <ServiceTile
                item={s05}
                onClick={() => onSelectService(s05)}
                className="h-[220px] sm:h-[133px]"
                numSize="text-[26px]"
                titleSize="text-[15px]"
                compact
              />
              <ServiceTile
                item={s06}
                onClick={() => onSelectService(s06)}
                className="h-[220px] sm:h-[133px]"
                numSize="text-[26px]"
                titleSize="text-[15px]"
                compact
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceTile({
  item,
  onClick,
  className,
  numSize,
  titleSize,
  compact = false,
}: {
  item: ServiceItem;
  onClick: () => void;
  className: string;
  numSize: string;
  titleSize: string;
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`service-tile-fx group relative w-full overflow-hidden rounded-[12px] bg-[#111] text-left cursor-pointer focus-visible:outline-2 ${className}`}
      aria-label={`Xem dịch vụ ${item.num} - ${item.title}`}
    >
      <SafeImage
        src={item.image}
        alt={item.alt}
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
      />
      {/* Dark bottom scrim ensuring crisp contrast */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.86) 0%, rgba(0,0,0,0.38) 46%, rgba(0,0,0,0.04) 100%)',
        }}
      />

      {/* Content overlay */}
      <div
        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 ${
          compact ? 'p-3' : 'p-4 sm:p-5'
        }`}
      >
        {item.featured ? (
          <div className="flex items-start gap-3">
            <span
              className={`font-exo italic font-extrabold leading-none text-grad-dark shrink-0 ${numSize}`}
            >
              {item.num}
            </span>
            <div>
              <h3 className={`font-bold text-white leading-tight ${titleSize}`}>
                {item.title}
              </h3>
              {item.desc && (
                <p className="mt-1 text-[12px] text-white/85 leading-snug max-w-[330px]">
                  {item.desc}
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col leading-tight">
            <span
              className={`font-exo italic font-extrabold leading-none text-grad-dark ${numSize}`}
            >
              {item.num}
            </span>
            <h3 className={`mt-1 font-bold text-white leading-tight ${titleSize}`}>
              {item.title}
            </h3>
          </div>
        )}

        <span
          className={`flex shrink-0 items-center justify-center rounded-full border border-white/85 text-white transition-all duration-200 group-hover:bg-brand-grad group-hover:border-transparent ${
            compact ? 'h-[26px] w-[26px]' : 'h-[32px] w-[32px]'
          }`}
          aria-hidden="true"
        >
          <Play className={`${compact ? 'h-2.5 w-2.5' : 'h-3 w-3'} fill-current ml-0.5`} />
        </span>
      </div>
    </button>
  );
}
