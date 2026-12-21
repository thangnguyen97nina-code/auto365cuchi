# Thay đổi so với bản trước

1. **Lỗi header PC hiển thị lặp 2 header** (loi-1.png)
   - Nguyên nhân: dùng `min-[1200px]:hidden` của Tailwind v4 bị CSS ghi đè thứ tự → khối tablet hiện cùng khối desktop.
   - Sửa: dùng class media-query cố định `.hdr-desktop / .hdr-tablet / .hdr-mobile / .hdr-drawer` (src/index.css).
2. **Logo AUTOBOT**: tách thành biểu tượng (trái) + chữ AUTOBOT (phải), cân đối dưới logo Auto365.
   - Component mới `AutobotLockup`, `FittedTagline` trong src/components/BrandUI.tsx.
   - Ảnh mới: public/images/logo/autobot-mark.png, autobot-text.png.
   - Header (đen), Footer (trắng), menu mobile; trên điện thoại < 480px chỉ hiện biểu tượng.
   - Khẩu hiệu "HỆ THỐNG NÂNG CẤP XE TOÀN QUỐC" căn đều đúng bằng chiều rộng logo.
3. **Chữ "365" màu đỏ → xanh #0306B9**: đổi trong ảnh banner-right.jpg và about-garage.jpg (biển hiệu). Ảnh gốc lưu ở backup-original-images/.
