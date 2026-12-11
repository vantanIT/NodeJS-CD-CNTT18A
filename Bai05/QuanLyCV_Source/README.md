
# QUẢN LÝ CÔNG VIỆC HẰNG NGÀY – QuanLyCV

## 1. Giới thiệu
QuanLyCV là ứng dụng web hỗ trợ người dùng quản lý công việc hằng ngày. Người dùng có thể thêm, xem, cập nhật và xóa công việc thông qua giao diện web.

## 2. Công nghệ sử dụng
- **Node.js:** Môi trường chạy JavaScript phía máy chủ.
- **Express.js:** Xây dựng máy chủ và API.
- **HTML/CSS/JavaScript:** Xây dựng giao diện người dùng.
- **JSON:** Lưu trữ dữ liệu công việc trong tệp `tasks.json`.

## 3. Chức năng chính
- Hiển thị danh sách công việc.
- Thêm công việc mới.
- Cập nhật thông tin công việc.
- Xóa công việc.
- Quản lý dữ liệu thông qua các API.

## 4. Cấu trúc dự án
```text
QuanLyCV/
├── controllers/
│   └── taskController.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
├── screenshots/
├── App.js
├── package.json
├── package-lock.json
└── tasks.json
```

## 5. Hướng dẫn cài đặt và chạy
**Bước 1:** Cài đặt Node.js.

**Bước 2:** Mở terminal tại thư mục dự án và cài đặt thư viện:
```bash
npm install
```

**Bước 3:** Khởi chạy ứng dụng:
```bash
node App.js
```

**Bước 4:** Mở trình duyệt và truy cập:
```text
http://localhost:3000
```

## 6. API
| Phương thức | Đường dẫn | Chức năng |
|---|---|---|
| GET | `/api/tasks` | Lấy danh sách công việc |
| GET | `/api/tasks/:id` | Xem công việc theo ID |
| POST | `/api/tasks` | Thêm công việc |
| PUT | `/api/tasks/:id` | Cập nhật công việc |
| DELETE | `/api/tasks/:id` | Xóa công việc |

## 7. Triển khai trực tuyến
 https://github.com/vantanIT/QuanLyCV
 https://bai05-quanlycv-0en1.onrender.com
