# BÀI TẬP 02 – XÂY DỰNG WEBSITE TRA CỨU SẢN PHẨM

## 1. Giới thiệu
Xây dựng website tra cứu sản phẩm công nghệ với Node.js và Express.js. Website có giao diện hiển thị danh sách sản phẩm, tìm kiếm và lọc sản phẩm theo giá.

## 2. Công nghệ sử dụng
- Node.js
- Express.js
- HTML, CSS, JavaScript
- Kiến trúc MVC (Model – View – Controller)

## 3. Chức năng chính
- Hiển thị danh sách sản phẩm.
- Xem thông tin chi tiết sản phẩm.
- Tìm kiếm sản phẩm theo tên.
- Lọc sản phẩm theo mức giá.
- Cung cấp API lấy danh sách và chi tiết sản phẩm.

## 4. Cấu trúc thư mục

```text
Bt02/
├── controllers/
│   └── productController.js
├── models/
│   └── productModel.js
├── routes/
│   └── productRoutes.js
├── public/
│   └── style.css
├── views/
│   ├── products.html
│   └── detail.html
├── app.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## 5. Hướng dẫn chạy chương trình

Bước 1: Mở Terminal tại thư mục Bt02.

Bước 2: Cài đặt thư viện:

```bash
npm install
```

Bước 3: Khởi chạy ứng dụng:

```bash
node app.js
```

Bước 4: Mở trình duyệt và truy cập:

http://localhost:3004/products

## 6. Các đường dẫn API
- `GET /api/products`: Lấy danh sách sản phẩm.
- `GET /api/products/:id`: Lấy thông tin sản phẩm theo ID.
