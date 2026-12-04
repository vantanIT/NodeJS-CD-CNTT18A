# BÀI 4 – XÂY DỰNG WEB VỚI EXPRESS

## 1. Giới thiệu
Xây dựng ứng dụng web bằng Node.js và Express.js, thực hành định tuyến (Routing), Middleware, ghi log máy chủ, đếm request và xử lý mã trạng thái HTTP.

## 2. Công nghệ sử dụng
- Node.js
- Express.js
- JavaScript
- HTTP

## 3. Chức năng
- **Trang chủ (`/`):** Hiển thị menu điều hướng.
- **Tin tức (`/news`):** Hiển thị nội dung tin tức.
- **Quản trị (`/admin`):** Kiểm tra mã truy cập giả lập.
- **Thống kê (`/stats`):** Hiển thị tổng số request.
- **Middleware:** Ghi lại thời gian, phương thức HTTP và đường dẫn truy cập.
- **Xử lý lỗi:** Trả về HTTP 403 khi mã truy cập không hợp lệ và HTTP 404 khi đường dẫn không tồn tại.

## 4. Cấu trúc dự án

```text
Bt03/
├── app.js
├── package.json
├── package-lock.json
├── node_modules/
└── README.md
```

## 5. Hướng dẫn chạy

Cài đặt thư viện:

```bash
npm install
```

Khởi động máy chủ:

```bash
node app.js
```

Truy cập ứng dụng tại:

http://localhost:3005

## 6. Các đường dẫn kiểm thử

| Đường dẫn | Kết quả |
|---|---|
| `/` | Trang chủ – HTTP 200 |
| `/news` | Trang tin tức – HTTP 200 |
| `/admin` | Từ chối truy cập – HTTP 403 |
| `/admin?code=123456` | Truy cập quản trị – HTTP 200 |
| `/stats` | Thống kê request – HTTP 200 |
| `/abc` | Không tìm thấy trang – HTTP 404 |

## 7. Kết quả thực hiện
Ứng dụng chạy trên localhost cổng 3005. Middleware ghi log các request trong Terminal và bộ đếm thống kê số request đã nhận.

