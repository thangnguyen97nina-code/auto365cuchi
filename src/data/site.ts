export interface NavItem {
  label: string;
  href: string;
  active?: boolean;
}

export interface CategoryDropdownItem {
  label: string;
  href: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  desc?: string;
  image: string;
  alt: string;
  featured?: boolean;
}

export interface EcosystemItem {
  label: string;
  image: string;
  href: string;
}

export interface ProductItem {
  id: string;
  name: string;
  priceLabel: string;
  priceValue: string;
  image: string;
  alt: string;
  tab: string;
  specs: string[];
}

export interface ProductGroup {
  id: string;
  title: string;
  tabs: string[];
  products: ProductItem[];
}

export interface BrandItem {
  name: string;
  image: string;
  alt: string;
}

export interface StatItem {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface ProjectSmallItem {
  icon: 'screen' | 'lamp' | 'camera' | 'wheel';
  category: string;
  title: string;
  href: string;
  specs: string;
}

export interface CompareTab {
  id: string;
  label: string;
  image: string;
  afterPill: string;
  beforePill: string;
  afterTitle: string;
  afterDesc: string;
  beforeTitle: string;
  beforeDesc: string;
  beforeFilter: string;
  afterFilter: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  alt: string;
  content: string;
}

export const SITE_DATA = {
  brand: {
    name: 'AUTO 365 CỦ CHI',
    tagline: 'HỆ THỐNG NÂNG CẤP XE TOÀN QUỐC',
    topLogo: '/images/logo/auto365.png',
    topLogoWhite: '/images/logo/auto365-white.png',
    secondLogo: {
      src: '/images/logo/logo-autobot.png',
      markSrc: '/images/logo/autobot-mark.png',
      textSrc: '/images/logo/autobot-text.png',
      srcDark: '/images/logo/logo-autobot-dark.png',
      useDarkAutobot: false,
      url: '#',
      alt: 'AUTOBOT',
    },
    hotlineDisplay: '0921 365 365',
    hotlineCompact: '0921 365 365',
    hotlineHref: 'tel:0921365365',
    zaloHref: 'https://zalo.me/0921365365',
    email: 'autobot@gmail.com',
    website: 'www.tenmiencuaban.com',
    mst: '0319281193',
    address: '122 KP2, Tỉnh Lộ 8, Thị Trấn Củ Chi, Tp.HCM',
    hours: '8h00 - 17h00 ( T2- Cn)',
    mapsHref: 'https://maps.google.com/?q=122+KP2,+T%E1%BB%89nh+L%E1%BB%99+8,+Th%E1%BB%8B+Tr%E1%BA%A5n+C%E1%BB%A7+Chi,+TP.HCM',
  },

  header: {
    searchPlaceholder: 'Tìm kiếm',
    warrantyBtn: 'Tra cứu bảo hành',
    hotlineLabel: 'HOTLINE TƯ VẤN',
    categoryBtn: 'DANH MỤC SẢN PHẨM',
    categories: [
      { label: 'Phim cách nhiệt', href: '#phim-cach-nhiet' },
      { label: 'Đèn tăng sáng', href: '#den-tang-sang' },
      { label: 'Màn hình Android', href: '#man-hinh-android' },
      { label: 'Camera hành trình', href: '#camera-hanh-trinh' },
      { label: 'Android Box', href: '#android-box' },
      { label: 'Âm thanh ô tô', href: '#he-sinh-thai' },
    ] as CategoryDropdownItem[],
    menu: [
      { label: 'TRANG CHỦ', href: '#top', active: true },
      { label: 'GIỚI THIỆU', href: '#gioi-thieu' },
      { label: 'DỊCH VỤ', href: '#dich-vu' },
      { label: 'SẢN PHẨM', href: '#san-pham' },
      { label: 'ALBUM ẢNH', href: '#hieu-qua' },
      { label: 'TIN TỨC', href: '#tin-tuc' },
      { label: 'LIÊN HỆ', href: '#lien-he' },
    ] as NavItem[],
  },

  hero: {
    tag: 'HỆ THỐNG NÂNG CẤP XE',
    titleTop: 'AUTO 365',
    titleBottom: 'CỦ CHI',
    description:
      'Toàn bộ sản phẩm đèn được lắp đặt tại đây đều được bảo hành điện tử trên trang web chính của GTR Việt Nam .',
    thumbs: [
      { src: '/images/hero-thumb-01.jpg', alt: 'Hộp sản phẩm đèn LED và dung dịch phủ ceramic chính hãng' },
      { src: '/images/hero-thumb-02.jpg', alt: 'Kỹ thuật viên nâng cấp khoang máy tại Auto 365 Củ Chi' },
      { src: '/images/hero-thumb-03.jpg', alt: 'Cụm đèn Bi LED độ ánh sáng sắc nét' },
    ],
    ctaLabel: 'LIÊN HỆ NGAY',
    consultLabel: 'Liên hệ tư vấn',
    rightImage: '/images/hero-right-blue.jpg',
    rightImageAlt: 'Mặt tiền gara Auto 365 Củ Chi cùng xe Audi RS7 màu xanh thương hiệu',
  },

  services: {
    eyebrow: 'DỊCH VỤ',
    title: 'GIẢI PHÁP CHO MỌI HÀNH TRÌNH',
    subtitle: 'Chăm sóc toàn diện - nâng cấp vượt trội - Trải nghiệm đẳng cấp',
    ctaLabel: 'XEM TẤT CẢ',
    items: [
      {
        num: '01',
        title: 'Giải pháp nâng cấp toàn diện',
        desc: 'Dịch vụ vệ sinh, phục hồi và bảo vệ xe ô tô một cách toàn diện',
        image: '/images/service-01.jpg',
        alt: 'Xe ô tô trong khu vực showroom Auto 365 Củ Chi',
        featured: true,
      },
      {
        num: '02',
        title: 'Lắp đặt phụ kiện',
        image: '/images/service-02.jpg',
        alt: 'Kỹ thuật viên lắp đặt màn hình Android và phụ kiện ô tô',
      },
      {
        num: '03',
        title: 'Bảo dưỡng nhanh',
        image: '/images/service-03.jpg',
        alt: 'Dịch vụ bảo dưỡng nhanh ô tô tại Auto 365 Củ Chi',
      },
      {
        num: '04',
        title: 'Dán PPF',
        image: '/images/service-04.jpg',
        alt: 'Dán phim PPF bảo vệ sơn xe ô tô',
      },
      {
        num: '05',
        title: 'Phủ Ceramic',
        image: '/images/service-05.jpg',
        alt: 'Thi công phủ Ceramic bóng gương bảo vệ sơn xe',
      },
      {
        num: '06',
        title: 'Chăm sóc xe',
        image: '/images/service-06.jpg',
        alt: 'Chăm sóc và nâng cấp đèn xe chuyên nghiệp',
      },
    ] as ServiceItem[],
  },

  ecosystem: {
    eyebrow: 'AUTO 365 CỦ CHI',
    title: 'HỆ SINH THÁI SẢN PHẨM',
    items: [
      { label: 'Phim cách nhiệt', image: '/images/eco-01.jpg', href: '#phim-cach-nhiet' },
      { label: 'Đèn tăng sáng', image: '/images/eco-02.jpg', href: '#den-tang-sang' },
      { label: 'Màn hình Android', image: '/images/eco-03.jpg', href: '#man-hinh-android' },
      { label: 'Camera hành trình', image: '/images/eco-04.jpg', href: '#camera-hanh-trinh' },
      { label: 'Android Box', image: '/images/eco-05.jpg', href: '#android-box' },
      { label: 'Âm thanh ô tô', image: '/images/eco-06.jpg', href: '#san-pham' },
    ] as EcosystemItem[],
  },

  productGroups: [
    {
      id: 'phim-cach-nhiet',
      title: 'Phim Cách Nhiệt',
      tabs: ['Tất cả', 'Sản phẩm 1', 'Sản phẩm 2', 'Sản phẩm 3', 'Sản phẩm 4'],
      products: [
        {
          id: 'film-1',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-films-01.jpg',
          alt: 'Cuộn phim cách nhiệt đa sắc cao cấp',
          tab: 'Sản phẩm 1',
          specs: ['Cản tia UV đến 99.9%', 'Giảm nhiệt khoang lái vượt trội', 'Bảo hành điện tử chính hãng'],
        },
        {
          id: 'film-2',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-films-02.jpg',
          alt: 'Cuộn phim cách nhiệt màu đen khói',
          tab: 'Sản phẩm 2',
          specs: ['Độ truyền sáng tiêu chuẩn', 'Chống chói khi lái đêm', 'Không cản sóng GPS / 4G'],
        },
        {
          id: 'film-3',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-films-03.jpg',
          alt: 'Bộ cuộn phim cách nhiệt cho ô tô',
          tab: 'Sản phẩm 3',
          specs: ['Thi công phòng kín không bụi', 'Tăng tính riêng tư khoang xe', 'Bảo vệ nội thất khỏi bạc màu'],
        },
        {
          id: 'film-4',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-films-04.jpg',
          alt: 'Cuộn phim cách nhiệt ánh bạc phản xạ nhiệt',
          tab: 'Sản phẩm 4',
          specs: ['Công nghệ gốm nano đa lớp', 'Cách nhiệt hồng ngoại cao', 'Độ bền màu 10 năm'],
        },
        {
          id: 'film-5',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-films-05.jpg',
          alt: 'Hộp phim cách nhiệt X-CARE màu vàng chính hãng',
          tab: 'Sản phẩm 1',
          specs: ['Nhập khẩu nguyên hộp', 'Độ trong quang học cao', 'Lắp đặt nhanh trong 2 giờ'],
        },
      ],
    },
    {
      id: 'den-tang-sang',
      title: 'Đèn Tăng Sáng',
      tabs: ['Tất cả', 'Sản phẩm 1', 'Sản phẩm 2', 'Sản phẩm 3', 'Sản phẩm 4'],
      products: [
        {
          id: 'light-1',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-lights-01.jpg',
          alt: 'Cặp đèn Bi LED mini màu đen',
          tab: 'Sản phẩm 1',
          specs: ['Cường độ sáng cao, mặt cắt gọn', 'Chống chói xe đối diện', 'Bảo hành điện tử GTR Việt Nam'],
        },
        {
          id: 'light-2',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-lights-02.jpg',
          alt: 'Bộ hộp và đèn bi LED tăng sáng',
          tab: 'Sản phẩm 2',
          specs: ['Nhiệt màu 5500K bám đường', 'Quạt tản nhiệt êm ái', 'Lắp đặt zin theo chóa đèn'],
        },
        {
          id: 'light-3',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-lights-03.jpg',
          alt: 'Đèn bi LED thấu kính xanh dương',
          tab: 'Sản phẩm 3',
          specs: ['Thấu kính AR phủ xanh chống phản xạ', 'Ánh sáng cos rộng, pha xa', 'Chống nước đạt chuẩn IP68'],
        },
        {
          id: 'light-4',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-lights-04.jpg',
          alt: 'Cặp bi LED thân đen tản nhiệt nhôm',
          tab: 'Sản phẩm 4',
          specs: ['Thiết kế nhỏ gọn phù hợp nhiều dòng xe', 'Chip LED hiệu suất cao', 'Tuổi thọ trên 30.000 giờ'],
        },
        {
          id: 'light-5',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-lights-05.jpg',
          alt: 'Bộ đèn bi gầm tăng sáng chính hãng',
          tab: 'Sản phẩm 2',
          specs: ['Phá sương đi mưa an toàn', 'Chỉnh góc chiếu chuẩn đăng kiểm', 'Tích hợp 2 chế độ pha cos'],
        },
      ],
    },
    {
      id: 'man-hinh-android',
      title: 'Màn Hình Android',
      tabs: ['Tất cả', 'Sản phẩm 1', 'Sản phẩm 2', 'Sản phẩm 3', 'Sản phẩm 4'],
      products: [
        {
          id: 'screen-1',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-screens-01.jpg',
          alt: 'Màn hình Android thông minh ô tô đa nhiệm',
          tab: 'Sản phẩm 1',
          specs: ['Màn hình IPS cảm ứng mượt mà', 'Điều khiển giọng nói tiếng Việt', 'Tích hợp bản đồ dẫn đường thông minh'],
        },
        {
          id: 'screen-2',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-screens-02.jpg',
          alt: 'Bộ màn hình Android UTOUR chính hãng',
          tab: 'Sản phẩm 2',
          specs: ['Chip xử lý 8 nhân tốc độ cao', 'Hỗ trợ Apple CarPlay / Android Auto', 'Cảnh báo giao thông AI ADAS'],
        },
        {
          id: 'screen-3',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-screens-03.jpg',
          alt: 'Màn hình Android viền mỏng kèm mặt dưỡng zin',
          tab: 'Sản phẩm 3',
          specs: ['Lắp đặt jack zin 100%', 'Kết nối camera 360 độ sắc nét', 'Chia đôi màn hình chạy song song'],
        },
        {
          id: 'screen-4',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-screens-04.jpg',
          alt: 'Màn hình Android kích thước lớn cho ô tô',
          tab: 'Sản phẩm 4',
          specs: ['Khe cắm sim 4G phát Wi-Fi', 'Bộ cân chỉnh âm thanh DSP', 'Bảo hành chính hãng 24 tháng'],
        },
        {
          id: 'screen-5',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-screens-05.jpg',
          alt: 'Hộp và màn hình Android UTOUR bản đồ thông minh',
          tab: 'Sản phẩm 1',
          specs: ['Độ phân giải 2K siêu nét', 'Thiết kế sang trọng đồng bộ taplo', 'Cập nhật phần mềm định kỳ'],
        },
      ],
    },
    {
      id: 'camera-hanh-trinh',
      title: 'Camera Hành Trình',
      tabs: ['Tất cả', 'Sản phẩm 1', 'Sản phẩm 2', 'Sản phẩm 3', 'Sản phẩm 4'],
      products: [
        {
          id: 'cam-1',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-cameras-01.jpg',
          alt: 'Camera hành trình gắn gương nhỏ gọn',
          tab: 'Sản phẩm 1',
          specs: ['Ghi hình độ phân giải 2K rõ biển số', 'Cảm biến Sony quay đêm vượt trội', 'Kết nối xem video qua Wi-Fi'],
        },
        {
          id: 'cam-2',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-cameras-02.jpg',
          alt: 'Camera hành trình màn hình rộng trước sau',
          tab: 'Sản phẩm 2',
          specs: ['Ghi hình đồng thời trước và sau', 'Cảnh báo tốc độ giới hạn', 'Hỗ trợ thẻ nhớ lên đến 128GB'],
        },
        {
          id: 'cam-3',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-cameras-03.jpg',
          alt: 'Camera hành trình ống kính kép xoay linh hoạt',
          tab: 'Sản phẩm 3',
          specs: ['Góc quay siêu rộng 170 độ', 'Cảm biến va chạm G-Sensor', 'Giám sát đỗ xe 24/7'],
        },
        {
          id: 'cam-4',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-cameras-04.jpg',
          alt: 'Camera hành trình thiết kế tinh gọn',
          tab: 'Sản phẩm 4',
          specs: ['Lắp đặt giấu dây thẩm mỹ', 'Hiển thị tốc độ và tọa độ GPS', 'Tự động ghi đè vòng lặp'],
        },
        {
          id: 'cam-5',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-cameras-05.jpg',
          alt: 'Camera hành trình Full HD nhỏ gọn',
          tab: 'Sản phẩm 2',
          specs: ['Ống kính chống lóa ban đêm', 'Chịu nhiệt tốt trong khoang lái', 'Bảo hành đổi mới chính hãng'],
        },
      ],
    },
    {
      id: 'android-box',
      title: 'Android Box',
      tabs: ['Tất cả', 'Sản phẩm 1', 'Sản phẩm 2', 'Sản phẩm 3', 'Sản phẩm 4'],
      products: [
        {
          id: 'box-1',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-boxes-01.jpg',
          alt: 'Android Box ELLIVIEW D5 chính hãng',
          tab: 'Sản phẩm 1',
          specs: ['Biến màn hình zin thành Android', 'Cắm cổng USB dùng ngay không tháo lắp', 'Tích hợp trợ lý giọng nói ICARV'],
        },
        {
          id: 'box-2',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-boxes-02.jpg',
          alt: 'Android Box ELLIVIEW D4 nhỏ gọn',
          tab: 'Sản phẩm 2',
          specs: ['Giữ nguyên 100% bảo hành hãng xe', 'Bản đồ cảnh báo tốc độ trực quan', 'Định vị theo dõi xe qua điện thoại'],
        },
        {
          id: 'box-3',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-boxes-03.jpg',
          alt: 'Android Box hệ điều hành Android 13',
          tab: 'Sản phẩm 3',
          specs: ['Hệ điều hành Android 13 mượt mà', 'RAM 4GB / ROM 64GB thoải mái lưu trữ', 'Hỗ trợ giải trí YouTube không quảng cáo'],
        },
        {
          id: 'box-4',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-boxes-04.jpg',
          alt: 'Android Box vỏ nhôm tản nhiệt viền xanh',
          tab: 'Sản phẩm 4',
          specs: ['Thiết kế tản nhiệt tối ưu chạy bền bỉ', 'Bluetooth 5.0 đàm thoại rảnh tay', 'Tương thích hầu hết dòng xe có CarPlay'],
        },
        {
          id: 'box-5',
          name: 'Màn hình Android thông minh màu đen xám R1122233',
          priceLabel: 'Giá: ',
          priceValue: 'Liên hệ',
          image: '/images/product-boxes-05.jpg',
          alt: 'Android Box Ottocast chính hãng',
          tab: 'Sản phẩm 1',
          specs: ['Kết nối ổn định không giật lag', 'Giao diện tối ưu cho lái xe', 'Cập nhật ứng dụng trực tiếp trên CH Play'],
        },
      ],
    },
  ] as ProductGroup[],

  bannerPair: [
    {
      image: '/images/banner-left-blue.jpg',
      alt: 'Auto 365 Củ Chi — Hệ thống nâng cấp xe hơi chuyên nghiệp',
      href: '#dich-vu',
    },
    {
      image: '/images/banner-right.jpg',
      alt: 'Không gian showroom trưng bày đèn tăng sáng, màn hình Android và phim cách nhiệt tại Auto 365 Củ Chi',
      href: '#gioi-thieu',
    },
  ],

  brands: {
    eyebrow: 'AUTO 365 CỦ CHI',
    title: 'THƯƠNG HIỆU ĐỒNG HÀNH',
    items: [
      { name: '3M', image: '/images/brand-3m.jpg', alt: 'Logo thương hiệu 3M' },
      { name: 'VAVA', image: '/images/brand-vava.jpg', alt: 'Logo thương hiệu VAVA' },
      { name: 'UMA Racing', image: '/images/brand-uma.jpg', alt: 'Logo thương hiệu UMA Racing' },
      { name: 'VIETMAP', image: '/images/brand-vietmap.jpg', alt: 'Logo thương hiệu VIETMAP' },
      { name: 'WEBVISION', image: '/images/brand-webvision.jpg', alt: 'Logo thương hiệu WEBVISION' },
      { name: 'HELIX German Car Hifi', image: '/images/brand-helix.jpg', alt: 'Logo thương hiệu HELIX German Car Hifi' },
    ] as BrandItem[],
  },

  about: {
    eyebrowPrefix: 'VỀ',
    eyebrowRest: 'AUTO 365 CỦ CHI',
    title: 'HƠN CẢ MỘT TRUNG TÂM CHĂM SÓC XE',
    subtitle: 'Chăm sóc toàn diện - nâng cấp vượt trội - Trải nghiệm đẳng cấp',
    paragraphs: [
      'Đội ngũ kỹ thuật viên tay nghề cao: Được đào tạo bài bản theo quy chuẩn khắt khe từ Auto365 Việt Nam, am hiểu sâu sắc hệ thống điện và cơ khí trên mọi dòng xe từ phổ thông đến hạng sang.',
      'Gara diện tích rộng rãi, bố trí khoa học gồm: Khu vực tiếp nhận xe, Phòng thi công tiêu chuẩn, Khu vực thi công đèn & điện, Khu vực dán phim, cùng phòng chờ đầy đủ tiện nghi cho khách hàng.',
    ],
    ctaLabel: 'XEM THÊM',
    image: '/images/about-garage.jpg',
    imageAlt: 'Toàn cảnh gara và khu vực thi công tại Auto 365 Củ Chi',
  },

  stats: [
    { value: '2019', label: 'Năm thành lập tại Củ Chi', highlight: true },
    { value: 'CN #2', label: 'Hệ thống Auto365 tại TP.HCM' },
    { value: 'Toàn quốc', label: 'Bảo hành điện tử minh bạch' },
    { value: '08–18h', label: 'Mở cửa tất cả các ngày' },
  ] as StatItem[],

  projects: {
    eyebrow: 'THI CÔNG THẬT TẠI XƯỞNG',
    titleLine1: 'DỰ ÁN THỰC TẾ TẠI',
    titleLine2: 'AUTO 365 CỦ CHI',
    aside:
      'Những trải nghiệm thực tế, sự tin tưởng từ khách hàng là động lực để Auto 365 không ngừng phát triển.',
    featured: {
      image: '/images/project-fortuner.jpg',
      alt: 'Kỹ thuật viên dán PPF cho SUV trắng bên cạnh Toyota Fortuner đen tại xưởng Auto 365 Củ Chi',
      meta: 'Toyota Fortuner · Độ đèn tăng sáng',
      title: 'Toyota Fortuner nâng cấp Bi LED V20',
      desc: 'Cải thiện rõ rệt tầm nhìn ban đêm khi chạy cao tốc và đường tỉnh lộ, giữ nguyên thẩm mỹ mặt đèn nguyên bản.',
      specs: 'Cấu hình: Cặp Bi LED V20 chính hãng · Bảo hành điện tử 3 năm · Căn chỉnh góc chiếu chuẩn đăng kiểm.',
    },
    small: [
      {
        icon: 'screen',
        category: 'Nội thất & Công nghệ',
        title: 'Màn hình Naviplay & LED nội thất ôtô',
        href: '#san-pham',
        specs: 'Màn hình Android Naviplay liền khối · Bộ LED nội thất Ambient Light 64 màu điều khiển qua app.',
      },
      {
        icon: 'lamp',
        category: 'Nội thất & Công nghệ',
        title: 'Màn hình Naviplay & LED nội thất ôtô',
        href: '#san-pham',
        specs: 'Nâng cấp ánh sáng Bi LED cos/pha kết hợp màn hình giải trí trung tâm kết nối CarPlay không dây.',
      },
      {
        icon: 'camera',
        category: 'Nội thất & Công nghệ',
        title: 'Màn hình Naviplay & LED nội thất ôtô',
        href: '#san-pham',
        specs: 'Combo camera 360 độ kết hợp màn hình Naviplay ghi hình toàn cảnh 4 mắt sắc nét.',
      },
      {
        icon: 'wheel',
        category: 'Nội thất & Công nghệ',
        title: 'Màn hình Naviplay & LED nội thất ôtô',
        href: '#san-pham',
        specs: 'Phục hồi khoang nội thất, bọc vô lăng da thật và nâng cấp hệ thống giải trí thông minh.',
      },
    ] as ProjectSmallItem[],
  },

  ctaBanner: {
    pillLabel: 'AUTO 365 CỦ CHI',
    titleLine1: 'NÂNG CẤP XE HƠI',
    titleLine2: 'CHUYÊN NGHIỆP',
    desc: 'Toàn bộ sản phẩm đèn được lắp đặt tại đây đều được bảo hành điện tử trên trang web chính của GTR Việt Nam .',
    consultLabel: 'Liên hệ tư vấn',
    leftImage: '/images/cta-left-blue.jpg',
    leftImageAlt: 'Xe MG ZS màu đen cùng phụ tùng bánh xe, phanh đĩa, piston, vô lăng và ắc quy 12V',
  },

  compare: {
    eyebrow: 'HIỆU QUẢ THỰC TẾ',
    titleLine1: 'KÉO ĐỂ SO SÁNH TRƯỚC & SAU',
    titleLine2: 'KHI NÂNG CẤP',
    tabs: [
      {
        id: 'nang-cap-xe',
        label: 'Nâng cấp xe',
        image: '/images/compare-tab1.jpg',
        afterPill: 'SAU KHI NÂNG CẤP',
        beforePill: 'TRƯỚC',
        afterTitle: 'Bi LED / Bi Laser Auto365',
        afterDesc:
          'Ánh sáng trắng sắc nét, mặt cắt chống chói xe đối diện, quan sát xa gấp nhiều lần.',
        beforeTitle: 'Đèn Halogen nguyên bản',
        beforeDesc:
          'Tầm chiếu ngắn, ánh sáng vàng yếu khi gặp trời mưa lớn hoặc đường không đèn.',
        afterFilter: 'contrast(1.06) brightness(1.04) saturate(1.08)',
        beforeFilter: 'blur(5.5px) saturate(0.55) brightness(0.84) sepia(0.14)',
      },
      {
        id: 'cham-soc-xe',
        label: 'Chăm sóc xe',
        image: '/images/project-fortuner.jpg',
        afterPill: 'SAU KHI CHĂM SÓC',
        beforePill: 'TRƯỚC',
        afterTitle: 'Đánh bóng & Phủ Ceramic',
        afterDesc:
          'Bề mặt sơn bóng sâu hiệu ứng gương, hạn chế bám bụi và nước mưa vượt trội.',
        beforeTitle: 'Bề mặt sơn xỉn màu',
        beforeDesc:
          'Xuất hiện vết xước dăm xoáy nhẹ và bám ố bẩn sau thời gian dài sử dụng.',
        afterFilter: 'contrast(1.08) brightness(1.05) saturate(1.12)',
        beforeFilter: 'blur(3px) saturate(0.42) brightness(0.82) contrast(0.9)',
      },
      {
        id: 'dan-film',
        label: 'Dán film cách nhiệt',
        image: '/images/service-03.jpg',
        afterPill: 'SAU KHI DÁN FILM',
        beforePill: 'TRƯỚC',
        afterTitle: 'Phim cách nhiệt gốm Nano',
        afterDesc:
          'Cản tia UV 99.9%, dịu mắt khi lái dưới trời nắng gắt và tăng sự riêng tư.',
        beforeTitle: 'Kính nguyên bản chưa dán',
        beforeDesc:
          'Hấp thụ nhiệt nhanh, gây chói mắt và làm điều hòa hoạt động quá tải.',
        afterFilter: 'contrast(1.06) brightness(0.96) saturate(1.05)',
        beforeFilter: 'blur(2.5px) brightness(1.16) saturate(0.6) sepia(0.16)',
      },
      {
        id: 'dan-ppf',
        label: 'Dán PPF',
        image: '/images/service-01.jpg',
        afterPill: 'SAU KHI DÁN PPF',
        beforePill: 'TRƯỚC',
        afterTitle: 'Phim bảo vệ sơn PPF',
        afterDesc:
          'Chống đá văng, tự phục hồi vết xước nhẹ, giữ nguyên giá trị lớp sơn zin.',
        beforeTitle: 'Chưa có lớp bảo vệ',
        beforeDesc:
          'Dễ trầy xước do va quẹt nhẹ, nhựa đường và hóa chất tẩy rửa thông thường.',
        afterFilter: 'contrast(1.08) brightness(1.04) saturate(1.1)',
        beforeFilter: 'blur(3.5px) saturate(0.48) brightness(0.82)',
      },
    ] as CompareTab[],
  },

  news: {
    eyebrow: 'TIN TỨC & SỰ KIỆN',
    title: 'LUÔN CẬP NHẬT THÔNG TIN MỚI',
    subtitle: 'Chăm sóc toàn diện - nâng cấp vượt trội - Trải nghiệm đẳng cấp',
    ctaLabel: 'XEM TẤT CẢ',
    items: [
      {
        id: 'news-1',
        title: 'PHỦ CERAMIC HAY DÁN PPF: GIẢI PHÁP NÀO BẢO VỆ SƠN XE TỐT NHẤT…',
        date: '17 tháng 12, 2026',
        excerpt:
          'Xám trung tính, xanh navy trầm tạo sự thanh lịch; Không quá nổi nhưng vẫn nét cá nhân hóa; Rất dễ … Giá độ VF3 canh rêu sẽ phụ thuộc vào từng hạng mục nâng cấp dao động từ vài trăm đến hơn trăm triệu',
        image: '/images/news-01.jpg',
        alt: 'Rửa xe và chăm sóc ngoại thất chuyên nghiệp tại Auto 365 Củ Chi',
        content:
          'Phủ Ceramic phù hợp cho nhu cầu tăng độ bóng sâu, chống bám nước và dễ vệ sinh hằng ngày. Trong khi đó, dán PPF tạo lớp màng vật lý dày hơn giúp chống đá văng và tự phục hồi vết xước nhẹ. Auto 365 Củ Chi luôn tư vấn gói bảo vệ tối ưu theo thói quen di chuyển của từng chủ xe.',
      },
      {
        id: 'news-2',
        title: 'HƯỚNG DẪN XỬ LÝ NHANH KHI Ô TÔ BỊ NGẬP…',
        date: '17 tháng 12, 2026',
        excerpt:
          'Xám trung tính, xanh navy trầm tạo sự thanh lịch; Không quá nổi nhưng vẫn giữ nét cá nhân hóa; Rất dễ …',
        image: '/images/news-02.jpg',
        alt: 'Kiểm tra và xử lý xe ô tô tại xưởng dịch vụ',
        content:
          'Khi xe đi vào vùng ngập sâu, tuyệt đối không khởi động lại động cơ nếu bị tắt máy để tránh hiện tượng thủy kích. Hãy tắt khóa điện, liên hệ cứu hộ đưa xe đến trung tâm kỹ thuật uy tín để vệ sinh nội thất, kiểm tra hệ thống điện và thay dầu hộp số.',
      },
      {
        id: 'news-3',
        title: 'HƯỚNG DẪN XỬ LÝ NHANH KHI Ô TÔ BỊ NGẬP…',
        date: '17 tháng 12, 2026',
        excerpt:
          'Xám trung tính, xanh navy trầm tạo sự thanh lịch; Không quá nổi nhưng vẫn giữ nét cá nhân hóa; Rất dễ …',
        image: '/images/news-03.jpg',
        alt: 'Quy trình bảo dưỡng và nâng cấp phụ kiện xe hơi',
        content:
          'Sau khi di chuyển qua khu vực mưa ngập, chủ xe nên kiểm tra lại giắc cắm đèn gầm, hệ thống cảm biến và phanh đĩa. Auto 365 Củ Chi hỗ trợ kiểm tra điện đèn miễn phí cho khách hàng đã nâng cấp tại hệ thống.',
      },
      {
        id: 'news-4',
        title: 'HƯỚNG DẪN XỬ LÝ NHANH KHI Ô TÔ BỊ NGẬP…',
        date: '17 tháng 12, 2026',
        excerpt:
          'Xám trung tính, xanh navy trầm tạo sự thanh lịch; Không quá nổi nhưng vẫn giữ nét cá nhân hóa; Rất dễ …',
        image: '/images/news-04.jpg',
        alt: 'Kiểm tra ghế da và vệ sinh nội thất sau mưa ngập',
        content:
          'Sàn xe và nỉ lót ẩm ướt là nguyên nhân chính gây mùi hôi và nấm mốc. Quy trình tháo ghế, giặt sạch và sấy khô khử khuẩn chuyên sâu sẽ giúp khoang nội thất trở lại trạng thái như mới.',
      },
    ] as NewsItem[],
  },

  footer: {
    description:
      'Đội ngũ kỹ thuật viên tay nghề cao: Được đào tạo bài bản theo quy chuẩn khắt khe từ Auto365 Việt Nam, am hiểu sâu sắc hệ thống điện và cơ khí trên mọi dòng xe từ phổ thông đến hạng sang.',
    ctaLabel: 'XEM THÊM',
    contactHeading: 'THÔNG TIN LIÊN HỆ',
    policiesHeading: 'CHÍNH SÁCH',
    policies: [
      'Chính sách dịch vụ',
      'Chính sách hỗ trợ',
      'Chính sách bảo mật',
      'Chính sách pháp lý',
      'Chính sách tư vấn',
    ],
    supportHeading: 'HỖ TRỢ KHÁCH HÀNG',
    supportLabel: 'Hotline tư vấn 24/7',
    mapBtnLabel: 'MAP HƯỚNG DẪN',
    copyrightBrand: 'AUTO 365 CỦ CHI',
    designedBy: 'NASANI',
  },
};
