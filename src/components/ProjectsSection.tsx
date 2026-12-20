import { Monitor, Lightbulb, Camera, CircleDot, ChevronRight } from 'lucide-react';
import { SITE_DATA, ProjectSmallItem } from '../data/site';
import { Eyebrow, SafeImage } from './BrandUI';

interface ProjectsSectionProps {
  onSelectProject: (info: {
    category: string;
    title: string;
    image?: string;
    description: string;
  }) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const { featured, small } = SITE_DATA.projects;

  const renderIcon = (icon: ProjectSmallItem['icon']) => {
    const cls = 'h-[19px] w-[19px] text-[#0306B9]';
    switch (icon) {
      case 'screen':
        return <Monitor className={cls} />;
      case 'lamp':
        return <Lightbulb className={cls} />;
      case 'camera':
        return <Camera className={cls} />;
      case 'wheel':
        return <CircleDot className={cls} />;
    }
  };

  return (
    <section id="du-an" className="w-full bg-white py-[60px] scroll-mt-[100px]">
      <div className="site-container reveal">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <Eyebrow text={SITE_DATA.projects.eyebrow} />
            <h2 className="mt-1.5 text-[24px] sm:text-[30px] font-extrabold uppercase leading-[1.18] tracking-[-0.01em]">
              <span className="block text-[#1B1B1B]">{SITE_DATA.projects.titleLine1}</span>
              <span className="block text-[#0306B9]">{SITE_DATA.projects.titleLine2}</span>
            </h2>
          </div>

          <p className="text-[13px] leading-[1.6] text-[#444] lg:max-w-[420px] lg:text-right">
            {SITE_DATA.projects.aside}
          </p>
        </div>

        {/* Grid: LEFT big card (515px) + RIGHT 2x2 small cards */}
        <div className="mt-[28px] grid grid-cols-1 lg:grid-cols-[515fr_531fr] gap-[14px]">
          {/* Featured Big Card */}
          <article
            onClick={() =>
              onSelectProject({
                category: featured.meta,
                title: featured.title,
                image: featured.image,
                description: `${featured.desc} ${featured.specs}`,
              })
            }
            className="group flex flex-col overflow-hidden rounded-[12px] border border-[#E6E6E6] bg-white cursor-pointer transition-shadow hover:shadow-[0_12px_28px_rgba(0,0,0,0.08)]"
          >
            <div className="h-[240px] sm:h-[291px] w-full overflow-hidden bg-[#111]">
              <SafeImage
                src={featured.image}
                alt={featured.alt}
                width={515}
                height={291}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="p-[20px]">
              <div className="text-[11px] font-medium text-[#777]">{featured.meta}</div>
              <h3 className="mt-1 text-[17px] font-extrabold text-[#1B1B1B] group-hover:text-[#0306B9] transition-colors">
                {featured.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.55] text-[#555] line-clamp-2">
                {featured.desc}
              </p>
            </div>
          </article>

          {/* Right 2x2 Small Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-[14px]">
            {small.map((card, i) => (
              <button
                key={i}
                type="button"
                onClick={() =>
                  onSelectProject({
                    category: card.category,
                    title: card.title,
                    description: card.specs,
                  })
                }
                className="stagger-item group flex flex-col justify-between rounded-[12px] border border-[#E6E6E6] bg-white p-[20px] min-h-[190px] lg:h-[202px] text-left cursor-pointer transition-all hover:-translate-y-1 hover:border-[#C7CAFA] hover:shadow-[0_12px_26px_rgba(3,6,185,0.12)]"
              >
                <div>
                  <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-[#E9EAFD] transition-transform duration-200 group-hover:scale-110">
                    {renderIcon(card.icon)}
                  </span>
                  <div className="mt-3 text-[11px] font-medium text-[#777]">
                    {card.category}
                  </div>
                  <h3 className="mt-1 text-[15px] font-extrabold leading-[1.35] text-[#1B1B1B] line-clamp-2 group-hover:text-[#0306B9] transition-colors">
                    {card.title}
                  </h3>
                </div>

                <span className="mt-3 inline-flex items-center gap-0.5 text-[12px] font-bold text-[#0306B9]">
                  <span>Xem cấu hình</span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
