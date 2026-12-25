# PHAMNGOCQUYNH.COM — Bất Động Sản Lâm Hà & Vùng Ven Đà Lạt

**Slogan:** *Kết nối đầu tư – Kiến tạo tương lai.*  
**Hotline & Zalo chính thức:** `0901.599.529` ([zalo.me/0901599529](https://zalo.me/0901599529))  
**Khu vực trọng tâm:** Nam Ban, Nam Hà, Đinh Văn, Phú Sơn, Tân Hà, Phúc Thọ (huyện Lâm Hà) và vùng ven TP. Đà Lạt.

---

## Cấu trúc thư mục dự án

```text
E:\AGNGOCQUYNH
├── index.html          # Trang chủ chính thức của website
├── styles.css          # Giao diện màu xanh rừng – trắng kem – vàng đồng (Font Montserrat)
├── script.js           # Xử lý tìm kiếm, lọc sản phẩm, thư viện ảnh, tin tức và liên hệ
├── data/
│   ├── properties.js   # Danh sách sản phẩm bất động sản (thêm/sửa/xóa sản phẩm tại đây)
│   └── news.js         # Danh sách bài viết tin tức thị trường (đăng bài mới tại đây)
├── assets/
│   ├── favicon.svg     # Biểu tượng trên tab trình duyệt
│   └── images/         # Thư mục lưu hình ảnh banner, sản phẩm và bài viết
├── .gitignore          # Bỏ qua các file rác hệ thống khi đưa lên GitHub
├── .nojekyll           # Giúp GitHub Pages phục vụ website thuần HTML/CSS/JS ổn định
└── README.md           # Tài liệu hướng dẫn sử dụng dự án
```

---

## Hướng dẫn nhanh cho chủ website

### 1. Thêm bất động sản mới
1. Chép hình ảnh sản phẩm vào thư mục `assets/images/` (đặt tên không dấu, ví dụ: `dat-nam-ban-01.jpg`).
2. Mở file `data/properties.js`.
3. Sao chép một khối sản phẩm (từ `{` đến `},`), dán lên đầu danh sách `window.PNQ_PROPERTIES = [`.
4. Sửa thông tin thực tế (`code`, `title`, `location`, `type`, `area`, `legal`, `price`, `images`, `highlights`) và đổi `isSample: false`.
5. Lưu file và đẩy thay đổi lên GitHub.

### 2. Đăng bài viết tin tức mới
1. Chép ảnh đại diện bài viết vào `assets/images/`.
2. Mở file `data/news.js`.
3. Sao chép một khối bài viết (từ `{` đến `},`), dán lên đầu danh sách `window.PNQ_NEWS = [`.
4. Điền `title`, `date`, `category` (`"Thị trường"`, `"Quy hoạch"` hoặc `"Kinh nghiệm"`), `image`, `summary` và các đoạn văn trong `content`.
5. Lưu file và đẩy thay đổi lên GitHub.

### 3. Đưa website lên mạng miễn phí bằng GitHub Pages
1. Tạo một Repository mới trên tài khoản GitHub (`https://github.com/dalatlink`), đặt chế độ **Public**.
2. Đưa toàn bộ file trong thư mục dự án lên nhánh `main` của Repository đó.
3. Vào mục **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / thư mục `/ (root)` → bấm **Save**.
4. Nếu sử dụng tên miền riêng `PHAMNGOCQUYNH.COM`, nhập tên miền tại mục **Custom domain** trong **Settings → Pages** và trỏ bản ghi DNS theo hướng dẫn của GitHub Pages.
