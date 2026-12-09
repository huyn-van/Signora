# Signora – Nhận diện chữ cái ngôn ngữ ký hiệu (ASL)

Signora chạy hoàn toàn trên trình duyệt, nhận diện bảng chữ cái ASL (A–Z, `space`, `del`) từ camera.

**Link web:** https://<ten-github>.github.io/Web_SignLanguage/  <!-- TODO: thay bằng link GitHub Pages của nhóm -->

## Nội dung trang web
1. **Giới thiệu** – tên AI, làm được gì, dành cho ai
2. **Khung dùng thử** – bật camera, hiện chữ AI đoán và tỉ lệ %
3. **Hướng dẫn dùng** – đưa tay thế nào, đứng cách bao xa, mẹo để AI đoán đúng
4. **AI sai khi nào?** – các trường hợp AI hay nhầm
5. **Thành viên nhóm**

## Công nghệ
- MediaPipe Hands: lấy 21 điểm mốc bàn tay
- TensorFlow.js: mô hình MLP (63 → 128 → 64 → 28) trong `mlp_web_model/`

## Cấu trúc thư mục

```
Signora/
├── index.html              # Khung HTML, nạp CSS/JS
├── README.md
├── css/
│   ├── base.css            # Biến màu, reset, nền, vệt sáng chuột
│   ├── navbar.css          # Thanh điều hướng + viên trạng thái
│   ├── layout.css          # main, tiêu đề mục, thẻ .card, footer
│   ├── buttons.css         # Nút bấm + công tắc
│   ├── camera.css          # Khung camera, banner, thanh thông báo
│   ├── prediction.css      # Kết quả, độ tự tin, top-3, ô văn bản
│   ├── sections.css        # Giới thiệu, hướng dẫn, "AI sai khi nào?"
│   ├── team.css            # Thẻ thành viên nhóm
│   ├── theme.css           # Chế độ tối (ghi đè biến màu), nút chuyển, đổi logo
│   └── responsive.css      # Media query chung (nạp cuối cùng)
├── assets/                 # Logo (bản sáng/tối), favicon
├── js/
│   ├── theme.js            # Nút sáng/tối, ghi nhớ lựa chọn (localStorage)
│   ├── config.js           # Hằng số: CLASSES, ngưỡng, đường dẫn model
│   ├── dom.js              # Tham chiếu phần tử DOM
│   ├── ui.js               # setStatus, setCam, showIdle, renderTop3
│   ├── sentence.js         # Văn bản ghép được: xóa / sao chép / đọc
│   ├── hand-utils.js       # handGeometry, buildFeatures
│   ├── model.js            # Tải mô hình MLP và dự đoán
│   ├── recognizer.js       # onResults: logic nhận diện mỗi khung hình
│   ├── camera.js           # Bật/tắt camera, khởi tạo MediaPipe Hands
│   └── main.js             # Điểm khởi động
├── mlp_web_model/          # model.json + group1-shard1of1.bin (BẮT BUỘC có cả 2 file)
└── avatars/                # ảnh thành viên: van, quynhanh, thy, nhan, hung (.jpg)
```

## Chạy trên máy
Camera cần `https` hoặc `localhost`, nên không mở trực tiếp file bằng `file://`:

```bash
python -m http.server 8000
# mở http://localhost:8000
```

## Thành viên
| Họ tên | MSSV | Vai trò |
|---|---|---|
| Huỳnh Thị Thanh Vân | 26127498 | Trưởng nhóm & kiểm thử dữ liệu |
| Đào Ngọc Quỳnh Anh | 26127014 | Huấn luyện mô hình AI |
| Liêu Minh Thy | 26127449 | Kiểm thử dữ liệu & báo cáo |
| Hà Thiện Nhân | 26127329 | Giao diện website |
| Dương Trí Hưng | 26127146 | Kiểm thử & GitHub |
