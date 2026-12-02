# Chloe Makeup – Portfolio & Bảng Báo Giá Dịch Vụ Trang Điểm Chuyên Nghiệp

Website landing page giới thiệu dịch vụ trang điểm cá nhân hóa **Chloe Makeup** tại TP. Hồ Chí Minh, được xây dựng bằng **HTML5, CSS3 và JavaScript thuần** (không phụ thuộc framework nặng, tải trang cực nhanh và dễ dàng deploy lên GitHub Pages hoặc Vercel).

---

## 1. Cấu Trúc Thư Mục

```text
PROFILE/
├── index.html          # Trang chủ Portfolio, Bảng giá, Cam kết, Form đặt lịch & Footer
├── styles.css          # Giao diện nhận diện thương hiệu (Đỏ rượu – Hồng phấn – Trắng kem)
├── script.js           # Bộ lọc danh mục, Lightbox xem ảnh, Form đặt lịch & Menu mobile
├── README.md           # Tài liệu hướng dẫn sử dụng & deploy
└── assets/             # Thư mục chứa toàn bộ hình ảnh của website
    ├── hero-makeup.jpg     # Ảnh chân dung Hero cô dâu chính
    ├── bridal-classic.jpg  # Ảnh layout Makeup Cô Dâu / Dặm Ngõ
    ├── party-beauty.jpg    # Ảnh layout Makeup Tiệc / Kỷ Yếu / Bà Sui / Test
    ├── event-glam.jpg      # Ảnh layout Makeup Event
    ├── personal-class.jpg  # Ảnh Khóa học Makeup Cá Nhân
    └── zalo-qr.png         # (Bạn tự thêm) Ảnh mã QR Zalo hiển thị ở Footer
```

---

## 2. Hướng Dẫn Chạy Website Trên Máy Cá Nhân (Local)

Vì website sử dụng HTML/CSS/JS thuần, bạn không cần cài đặt `node_modules` phức tạp. Bạn có thể chạy bằng một trong các cách sau:

### Cách 1: Dùng Python (có sẵn trên macOS / Linux)
Mở Terminal tại thư mục `PROFILE` và chạy:
```bash
python3 -m http.server 8080
```
Sau đó mở trình duyệt truy cập: `http://localhost:8080`

### Cách 2: Dùng Node.js (`npx serve`)
Nếu máy đã cài Node.js, bạn có thể chạy:
```bash
npx serve .
```
Hoặc dùng extension **Live Server** trên VS Code (chuột phải vào `index.html` -> chọn **Open with Live Server**).

---

## 3. Hướng Dẫn Thay Thế Ảnh Portfolio Thật & Mã QR Zalo

Trước khi đưa website lên mạng (deploy), bạn nên thay thế các ảnh minh họa bằng ảnh thật do **Chloe Makeup** thực hiện:

1. **Chuẩn bị ảnh**:
   - Nên dùng ảnh định dạng `.jpg` hoặc `.webp` để tối ưu tốc độ tải trang (dung lượng lý tưởng dưới `500KB – 1MB` mỗi ảnh).
   - Ảnh Hero (`hero-makeup.jpg`) nên là ảnh chân dung dọc (tỷ lệ `3:4` hoặc `4:5`).
2. **Thay thế ảnh vào thư mục `assets/`**:
   - Chép ảnh thật của bạn vào thư mục `assets/` và **đặt trùng tên** với các file hiện có (`hero-makeup.jpg`, `bridal-classic.jpg`, `party-beauty.jpg`, `event-glam.jpg`, `personal-class.jpg`), hoặc cập nhật lại đường dẫn `src="assets/..."` trong file `index.html`.
3. **Thêm ảnh Mã QR Zalo**:
   - Lưu ảnh mã QR Zalo của số **0886.451.252** thành tên file **`zalo-qr.png`** và bỏ vào thư mục **`assets/`** (`assets/zalo-qr.png`).
   - Website đã được lập trình sẵn để tự động hiển thị mã QR ngay khi file `assets/zalo-qr.png` tồn tại (nếu chưa có file, khung footer sẽ hiển thị ô chờ gọn gàng).

---

## 4. Hướng Dẫn Deploy Miễn Phí Lên GitHub Pages / Vercel

### Deploy lên GitHub Pages
1. Tạo một repository mới trên GitHub (ví dụ: `chloe-makeup-portfolio`).
2. Đẩy toàn bộ code trong thư mục `PROFILE` lên nhánh `main`:
   ```bash
   git init
   git add .
   git commit -m "Deploy Chloe Makeup landing page"
   git branch -M main
   git remote add origin https://github.com/<ten-tai-khoan>/chloe-makeup-portfolio.git
   git push -u origin main
   ```
3. Vào **Settings** -> **Pages** -> tại mục **Build and deployment**, chọn Source là **Deploy from a branch** (`main` / `/ (root)`) -> bấm **Save**. Sau 1–2 phút website sẽ hoạt động.

### Deploy lên Vercel
1. Truy cập [vercel.com](https://vercel.com) và đăng nhập bằng GitHub.
2. Chọn **Add New... -> Project** và import repository `chloe-makeup-portfolio`.
3. Giữ nguyên cấu hình mặc định (Framework Preset: `Other`) và bấm **Deploy**.

---

## 5. Thông Tin Liên Hệ Chloe Makeup
- **Khu vực**: TP. Hồ Chí Minh
- **SĐT / Zalo**: 0886.451.252
- **Facebook**: Trang Trần (Chloe Makeup)
- **Giờ làm việc**: 09:00 – 19:00 hàng ngày
