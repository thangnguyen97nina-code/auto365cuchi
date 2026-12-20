import { SITE_DATA } from '../data/site';
import { Eyebrow, SafeImage } from './BrandUI';

export function EcosystemSection() {
  return (
    <section
      id="he-sinh-thai"
      className="w-full bg-[#EFEFEF] py-[50px] overflow-hidden"
    >
      <div className="site-container reveal">
        <div className="text-center">
          <Eyebrow text={SITE_DATA.ecosystem.eyebrow} center suffix />
          <h2 className="mt-1.5 text-[24px] sm:text-[30px] font-extrabold uppercase tracking-[-0.01em] text-[#1B1B1B]">
            {SITE_DATA.ecosystem.title}
          </h2>
        </div>

        {/* 6 slanted cards on desktop, 3x2 tablet, scroll-snap on mobile */}
        <div className="mt-[28px] flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-[12px] overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar px-2 py-2 -mx-2">
          {SITE_DATA.ecosystem.items.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="eco-card stagger-item shrink-0 w-[166px] md:w-auto h-[127px] snap-start rounded-[12px] bg-white shadow-[0_4px_14px_rgba(0,0,0,0.06)] flex items-center justify-center p-2.5 focus-visible:outline-2"
            >
              <div className="eco-card-inner flex flex-col items-center justify-center w-full h-full">
                <div className="h-[72px] w-full flex items-center justify-center overflow-hidden">
                  <SafeImage
                    src={item.image}
                    alt={item.label}
                    width={120}
                    height={72}
                    className="max-h-[70px] w-auto object-contain"
                  />
                </div>
                <span className="mt-1.5 text-[13.5px] font-semibold text-[#1B1B1B] whitespace-nowrap text-center">
                  {item.label}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
