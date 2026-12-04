# BÀI THỰC HÀNH BT05 – QUẢN LÝ THƯ VIỆN SÁCH

## 1. Giới thiệu
Xây dựng website quản lý thư viện sách sử dụng Node.js, Express.js và Pug theo mô hình MVC.

## 2. Công nghệ sử dụng
- Node.js
- Express.js
- Pug Template Engine
- HTML, CSS
- Git và GitHub

## 3. Chức năng
- Hiển thị danh sách sách.
- Xem thông tin chi tiết từng cuốn sách.
- Thêm sách mới.
- Chỉnh sửa thông tin sách.
- Xóa sách.
- Tìm kiếm theo tên sách, tác giả hoặc thể loại.
- Kiểm tra dữ liệu nhập.
- Ghi nhật ký các yêu cầu và xử lý trang không tồn tại, lỗi máy chủ.

## 4. Cấu trúc thư mục

```text
Bt05/
├── app.js
├── package.json
├── README.md
├── controllers/
│   └── bookController.js
├── models/
│   └── bookModel.js
├── routes/
│   └── bookRoutes.js
├── views/
│   ├── layout.pug
│   ├── index.pug
│   ├── detail.pug
│   └── form.pug
└── public/
    └── css/
        └── style.css
```

## 5. Hướng dẫn cài đặt và chạy chương trình

**Bước 1:** Cài đặt Node.js nếu máy chưa có.

**Bước 2:** Mở Terminal tại thư mục `Bt05`.

**Bước 3:** Cài đặt thư viện:

```bash
npm install
```

**Bước 4:** Khởi chạy ứng dụng:

```bash
node app.js
```

**Bước 5:** Mở trình duyệt và truy cập:

http://localhost:3007

## 6. Kiểm thử
Thực hiện kiểm tra các chức năng:
- Thêm sách với dữ liệu hợp lệ và không hợp lệ.
- Tìm kiếm sách theo tên hoặc tác giả.
- Xem chi tiết sách.
- Chỉnh sửa thông tin sách.
- Xóa sách.
- Kiểm tra đường dẫn không tồn tại.

Có thể nhờ ít nhất 3 bạn cùng lớp sử dụng và kiểm thử, sau đó ghi nhận kết quả thực tế.

## 7. Hình ảnh minh chứng
Các ảnh minh chứng được lưu trong thư mục dự án, gồm:
- `quanlythuvien.jpg`: Giao diện quản lý thư viện.
- `themsach.jpg`: Giao diện thêm sách.
- `ketquathem.jpg`: Kết quả thêm sách.
- `xoathuvien.jpg`: Giao diện/kết quả xóa sách.

