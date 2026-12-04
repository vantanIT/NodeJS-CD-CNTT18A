# Bài 04 - Bài tập 04: Tính điểm học tập

## 1. Giới thiệu
Xây dựng ứng dụng web sử dụng **Node.js, Express và Pug** để tính điểm tổng kết học tập của sinh viên dựa trên điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.

## 2. Công nghệ sử dụng
- Node.js
- Express.js
- Pug Template Engine
- HTML, CSS

## 3. Chức năng
- Nhập điểm thường xuyên, điểm giữa kỳ và điểm cuối kỳ.
- Tính điểm tổng kết theo trọng số.
- Hiển thị kết quả tính điểm trên giao diện web.
- Sử dụng CSS để định dạng giao diện.

## 4. Công thức tính điểm

- Điểm thường xuyên: 20%
- Điểm giữa kỳ: 30%
- Điểm cuối kỳ: 50%

**Công thức:**

`Điểm tổng kết = Điểm thường xuyên × 0.2 + Điểm giữa kỳ × 0.3 + Điểm cuối kỳ × 0.5`

## 5. Cấu trúc thư mục

```text
Bt04/
├── app.js
├── package.json
├── package-lock.json
├── public/
│   └── style.css
└── views/
    ├── index.pug
    └── result.pug
```

## 6. Hướng dẫn cài đặt và chạy

**Bước 1:** Mở terminal tại thư mục `Bai04/Bt04`.

**Bước 2:** Cài đặt các thư viện:

```bash
npm install
```

**Bước 3:** Khởi chạy ứng dụng:

```bash
node app.js
```

**Bước 4:** Mở trình duyệt và truy cập:

http://localhost:3006


