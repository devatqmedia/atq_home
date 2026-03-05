# ATQ MEDIA - Official Website

Website chính thức của **ATQ MEDIA** - Đơn vị cung cấp giải pháp Digital Marketing toàn diện.

## 🚀 Công nghệ sử dụng

Dự án được xây dựng trên nền tảng Nuxt 3 với các công nghệ hiện đại:

- **Framework:** [Nuxt 3](https://nuxt.com/) (Vue 3)
- **Styling:** Vanilla CSS (Scoped)
- **Đa ngôn ngữ:** @nuxtjs/i18n (Tiếng Việt & Tiếng Anh)
- **Icons:** Nuxt Icon (Lucide, v.v.)
- **Package Manager:** pnpm

## 🛠 Hướng dẫn phát triển

### 1. Cài đặt môi trường
Đảm bảo bạn đã cài đặt Node.js (khuyến nghị v18+) và pnpm.

```bash
# Cài đặt các phụ thuộc
pnpm install
```

### 2. Chạy môi trường Development
```bash
pnpm dev
```
Truy cập: `http://localhost:3000`

### 3. Kiểm tra mã nguồn (Linting)
```bash
pnpm lint
```

### 4. Xây dựng bản Production
```bash
pnpm build
```

## 📂 Cơ cấu thư mục chính

- `/app`: Chứa mã nguồn chính của ứng dụng.
  - `/components`: Các thành phần giao diện tái sử dụng.
  - `/pages`: Các trang của hệ thống (Nuxt routes).
  - `/constants`: Các biến cấu hình dùng chung (Tên công ty, Email, SDT...).
- `/i18n`: Chứa các file dịch thuật (`vi.json`, `en.json`).
- `/public`: Chứa các tài nguyên tĩnh như hình ảnh, favicon.

## ⚙️ Cấu hình thông tin liên hệ

Hầu hết các thông tin liên hệ và tên thương hiệu quan trọng được quản lý tập trung tại:
- **Thông tin liên lạc/Link:** `app/constants/contact.ts`
- **Văn bản dịch thuật:** `i18n/locales/vi.json` và `en.json`

---
© 2026 ATQ MEDIA. All rights reserved.
