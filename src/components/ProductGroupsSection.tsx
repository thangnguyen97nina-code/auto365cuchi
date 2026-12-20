import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { SITE_DATA, ProductGroup, ProductItem } from '../data/site';
import { GroupBadgeIcon, SafeImage } from './BrandUI';

interface ProductGroupsSectionProps {
  onSelectProduct: (groupTitle: string, product: ProductItem) => void;
  searchQuery?: string;
  onClearSearch?: () => void;
}

export function ProductGroupsSection({
  onSelectProduct,
  searchQuery = '',
  onClearSearch,
}: ProductGroupsSectionProps) {
  const firstThree = SITE_DATA.productGroups.slice(0, 3);
  const lastTwo = SITE_DATA.productGroups.slice(3);

  return (
    <div id="san-pham" className="w-full bg-white py-[16px]">
      {searchQuery.trim() && (
        <div className="site-container pt-6 pb-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#EEE]">
          <p className="text-[14px] text-[#333]">
            Kết quả tìm kiếm cho:{' '}
            <strong className="text-[#0306B9]">“{searchQuery.trim()}”</strong>
          </p>
          {onClearSearch && (
            <button
              type="button"
              onClick={onClearSearch}
              className="text-[13px] font-semibold text-[#0306B9] hover:underline cursor-pointer"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      )}

      {/* Groups 1–3: Phim Cách Nhiệt, Đèn Tăng Sáng, Màn Hình Android */}
      {firstThree.map((group) => (
        <ProductGroupRow
          key={group.id}
          group={group}
          searchQuery={searchQuery}
          onSelectProduct={(p) => onSelectProduct(group.title, p)}
        />
      ))}

      {/* Banner Pair between Màn Hình Android and Camera Hành Trình */}
      <div className="site-container my-[36px] reveal">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[17px]">
          {SITE_DATA.bannerPair.map((banner, idx) => (
            <a
              key={idx}
              href={banner.href}
              className="group block overflow-hidden rounded-[10px] shadow-sm focus-visible:outline-2"
            >
              <SafeImage
                src={banner.image}
                alt={banner.alt}
                width={519}
                height={265}
                className="w-full h-auto aspect-[519/265] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </a>
          ))}
        </div>
      </div>

      {/* Groups 4–5: Camera Hành Trình, Android Box */}
      {lastTwo.map((group) => (
        <ProductGroupRow
          key={group.id}
          group={group}
          searchQuery={searchQuery}
          onSelectProduct={(p) => onSelectProduct(group.title, p)}
        />
      ))}
    </div>
  );
}

function ProductGroupRow({
  group,
  searchQuery,
  onSelectProduct,
}: {
  group: ProductGroup;
  searchQuery: string;
  onSelectProduct: (product: ProductItem) => void;
}) {
  const [activeTab, setActiveTab] = useState(group.tabs[0]);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = group.products.filter((product) => {
    const matchesTab = activeTab === 'Tất cả' || product.tab === activeTab;
    if (!normalizedQuery) return matchesTab;
    const matchesSearch =
      product.name.toLowerCase().includes(normalizedQuery) ||
      group.title.toLowerCase().includes(normalizedQuery) ||
      product.alt.toLowerCase().includes(normalizedQuery);
    return matchesTab && matchesSearch;
  });

  // Always show filtered items (or full row when switching tabs if fewer than 1)
  const displayProducts =
    filteredProducts.length > 0 || normalizedQuery ? filteredProducts : group.products;

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollRow = (dir: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 240, behavior: 'smooth' });
    setTimeout(updateScrollButtons, 280);
  };

  if (normalizedQuery && displayProducts.length === 0) {
    return null;
  }

  return (
    <section
      id={group.id}
      aria-labelledby={`heading-${group.id}`}
      className="site-container py-[24px] scroll-mt-[120px] reveal"
    >
      {/* Group Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 min-h-[60px] mb-[12px]">
        <div className="flex items-center gap-2.5 shrink-0">
          <GroupBadgeIcon />
          <h2
            id={`heading-${group.id}`}
            className="text-[21px] sm:text-[24px] font-extrabold text-[#1B1B1B] tracking-[-0.01em]"
          >
            {group.title}
          </h2>
        </div>

        {/* Filter Tabs + Arrows */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0">
          <div
            className="flex items-center gap-1.5 shrink-0"
            role="tablist"
            aria-label={`Lọc sản phẩm ${group.title}`}
          >
            {group.tabs.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab);
                    if (scrollRef.current) {
                      scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                    }
                  }}
                  className={`h-[34px] rounded-[6px] px-3.5 text-[13px] whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand-grad font-bold text-white shadow-[0_4px_12px_-4px_rgba(3,6,185,0.5)]'
                      : 'border border-[#E5E5E5] bg-white font-medium text-[#333] hover:border-[#0306B9] hover:text-[#0306B9]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <ChevronRight className="hidden sm:block h-4 w-4 text-[#888] shrink-0 mx-0.5" aria-hidden="true" />

          <div className="hidden sm:flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollRow(-1)}
              aria-label={`Xem ${group.title} trước`}
              className={`flex h-[34px] w-[34px] items-center justify-center rounded-full border transition-colors cursor-pointer ${
                canPrev
                  ? 'border-[#333] bg-white text-[#1B1B1B] hover:border-[#0306B9] hover:text-[#0306B9]'
                  : 'border-[#E6E6E6] bg-[#F8F8F8] text-[#BDBDBD]'
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => scrollRow(1)}
              aria-label={`Xem ${group.title} tiếp theo`}
              className={`flex h-[34px] w-[34px] items-center justify-center rounded-full border transition-colors cursor-pointer ${
                canNext
                  ? 'border-[#333] bg-white text-[#1B1B1B] hover:border-[#0306B9] hover:text-[#0306B9]'
                  : 'border-[#D5D5D5] bg-white text-[#888]'
              }`}
            >
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Cards Row — 5 visible on desktop, 3 on tablet, 1.4 swipe on mobile */}
      <div
        ref={scrollRef}
        onScroll={updateScrollButtons}
        className="flex gap-[17px] overflow-x-auto lg:overflow-x-visible no-scrollbar snap-x snap-mandatory py-1"
      >
        {displayProducts.map((product, index) => {
          const isFeatured = index === 0;
          return (
            <article
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className={`product-card-fx stagger-item group shrink-0 snap-start w-[68vw] max-w-[240px] sm:w-[calc((100%-34px)/3)] lg:w-[calc((100%-68px)/5)] h-[312px] rounded-[8px] border bg-white flex flex-col justify-between overflow-hidden cursor-pointer transition-all duration-200 ${
                isFeatured
                  ? 'border-[#E6E6E6] shadow-[0_8px_22px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_30px_rgba(3,6,185,0.16)]'
                  : 'border-[#E6E6E6] hover:border-[#C7CAFA] hover:shadow-[0_12px_28px_rgba(3,6,185,0.12)]'
              }`}
            >
              {/* Image Area (185px) with small blue AUTO365 watermark top-right */}
              <div className="relative h-[185px] w-full bg-white p-3 flex items-center justify-center overflow-hidden">
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 top-2 z-10 font-exo italic font-extrabold text-[10.5px] tracking-[0.03em] leading-none pointer-events-none select-none"
                >
                  <span className="text-[#1B1B1B]">AUTO</span>
                  <span className="text-[#0306B9]">365</span>
                </span>
                <SafeImage
                  src={product.image}
                  alt={product.alt}
                  width={180}
                  height={160}
                  className="max-h-[155px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between px-3 pb-3 pt-1">
                <div>
                  <h3 className="text-[13px] font-medium leading-[1.35] text-[#222] line-clamp-2 min-h-[36px]">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-[12px] leading-none">
                    <span className="text-[#777]">{product.priceLabel}</span>
                    <span className="font-bold text-[#0306B9]">{product.priceValue}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectProduct(product);
                  }}
                  className={`mt-2.5 flex h-[32px] w-full items-center justify-between rounded-[16px] px-3.5 text-[12px] font-semibold transition-all duration-200 cursor-pointer ${
                    isFeatured
                      ? 'bg-brand-grad-h text-white shadow-[0_4px_12px_-4px_rgba(3,6,185,0.5)] group-hover:brightness-95'
                      : 'bg-[#F1F1F1] text-[#666] group-hover:bg-brand-grad-h group-hover:text-white'
                  }`}
                >
                  <span>Xem chi tiết</span>
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
