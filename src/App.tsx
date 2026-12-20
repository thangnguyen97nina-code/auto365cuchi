import { useState } from 'react';
import {
  DetailModal,
  DetailModalContent,
  WarrantyModal,
  useScrollReveal,
} from './components/BrandUI';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { EcosystemSection } from './components/EcosystemSection';
import { ProductGroupsSection } from './components/ProductGroupsSection';
import {
  AboutSection,
  BrandsSection,
  StatsSection,
} from './components/BrandsAboutStats';
import { ProjectsSection } from './components/ProjectsSection';
import { CompareSection, CtaBanner } from './components/CtaAndCompare';
import { FloatingActions, Footer, NewsSection } from './components/NewsAndFooter';
import { NewsItem, ProductItem, ServiceItem } from './data/site';

export default function App() {
  const [warrantyOpen, setWarrantyOpen] = useState(false);
  const [detailItem, setDetailItem] = useState<DetailModalContent | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useScrollReveal();

  const handleSearchSubmit = (q: string) => {
    setSearchQuery(q);
    const target = document.getElementById('san-pham');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectService = (svc: ServiceItem) => {
    setDetailItem({
      category: `Dịch vụ ${svc.num}`,
      title: svc.title,
      image: svc.image,
      description:
        svc.desc ||
        'Quy trình thi công chuẩn Auto365 Việt Nam với đội ngũ kỹ thuật viên tay nghề cao, thiết bị chuyên dụng và chế độ bảo hành điện tử minh bạch.',
      bullets: [
        'Tư vấn cấu hình phù hợp từng dòng xe',
        'Thi công phòng kín đạt tiêu chuẩn kỹ thuật',
        'Bảo hành điện tử chính hãng toàn quốc',
      ],
    });
  };

  const handleSelectProduct = (groupTitle: string, product: ProductItem) => {
    setDetailItem({
      category: groupTitle,
      title: product.name,
      image: product.image,
      description:
        'Sản phẩm chính hãng phân phối và lắp đặt trực tiếp tại Auto 365 Củ Chi. Liên hệ hotline để nhận báo giá ưu đãi cùng gói lắp đặt trọn gói.',
      bullets: product.specs,
    });
  };

  const handleSelectNews = (item: NewsItem) => {
    setDetailItem({
      category: `Tin tức · ${item.date}`,
      title: item.title,
      image: item.image,
      description: item.content,
    });
  };

  return (
    <div className="min-h-screen w-full bg-white text-[#1B1B1B]">
      {/* 1) Sticky Header */}
      <Header
        onOpenWarranty={() => setWarrantyOpen(true)}
        onSearchSubmit={handleSearchSubmit}
      />

      <main>
        {/* 2) Hero Banner */}
        <Hero />

        {/* 3) Dịch Vụ (Bento Collage) */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* 4) Hệ Sinh Thái Sản Phẩm */}
        <EcosystemSection />

        {/* 5) 5 Product Groups + Banner Pair */}
        <ProductGroupsSection
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery('')}
          onSelectProduct={handleSelectProduct}
        />

        {/* 6) Thương Hiệu Đồng Hành */}
        <BrandsSection />

        {/* 7) Về Auto 365 Củ Chi */}
        <AboutSection />

        {/* 8) Stats */}
        <StatsSection />

        {/* 9) Dự Án Thực Tế */}
        <ProjectsSection onSelectProject={(info) => setDetailItem(info)} />

        {/* 10) CTA Banner */}
        <CtaBanner />

        {/* 11) Hiệu Quả Thực Tế (Before / After Slider) */}
        <CompareSection />

        {/* 12) Tin Tức & Sự Kiện */}
        <NewsSection onSelectNews={handleSelectNews} />
      </main>

      {/* 13) Footer */}
      <Footer />

      {/* Floating Call/Zalo Buttons + Mobile Fixed Bottom Bar */}
      <FloatingActions onOpenWarranty={() => setWarrantyOpen(true)} />

      {/* Interactive Modals */}
      <WarrantyModal open={warrantyOpen} onClose={() => setWarrantyOpen(false)} />
      <DetailModal item={detailItem} onClose={() => setDetailItem(null)} />
    </div>
  );
}
