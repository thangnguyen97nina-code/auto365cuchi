# Auto 365 Củ Chi

Website one-page giới thiệu dịch vụ, sản phẩm, dự án thực tế và tin tức của **Auto 365 Củ Chi** (React + Vite + Tailwind CSS).

## Chạy local

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:3000`.

## Build production

```bash
npm run build
npm run preview
```

## Deploy lên Vercel (từ GitHub)

1. Push repository lên GitHub.
2. Đăng nhập [Vercel](https://vercel.com/) → **Add New Project** → chọn repo GitHub.
3. Cấu hình đã được khai báo sẵn trong `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Không cần biến môi trường (`Environment Variables`) vì website chạy hoàn toàn tĩnh (frontend).
5. Nhấn **Deploy**.

## Chỉnh sửa nội dung & hình ảnh

- Nội dung chữ, menu, sản phẩm, tin tức, hotline: `/src/data/site.ts`
- Hình ảnh: `/public/images/`
