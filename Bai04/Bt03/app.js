const express = require('express');
const app = express();

const PORT = 3005;
const ADMIN_CODE = '123456';

let requestCount = 0;

// Middleware 1: Ghi log và đếm request
app.use((req, res, next) => {
    requestCount++;

    const time = new Date().toLocaleString('vi-VN');

    console.log(`[${time}] ${req.method} ${req.originalUrl}`);

    next();
});

// Trang chủ
app.get('/', (req, res) => {
    res.status(200).send(`
        <h1>Trang chủ - Bai04/Bt03</h1>
        <ul>
            <li><a href="/news">Tin tức</a></li>
            <li><a href="/admin">Trang quản trị</a></li>
            <li><a href="/stats">Thống kê</a></li>
        </ul>
    `);
});

// Trang tin tức
app.get('/news', (req, res) => {
    res.status(200).send('<h1>Trang tin tức</h1><p>Chào mừng bạn đến với trang tin tức.</p>');
});

// Trang quản trị: kiểm tra mã truy cập giả lập
app.get('/admin', (req, res) => {
    const code = req.query.code;

    if (code !== ADMIN_CODE) {
        return res.status(403).send(`
            <h1>403 - Forbidden</h1>
            <p>Mã truy cập không hợp lệ hoặc chưa được cung cấp.</p>
            <p>Thử truy cập: <a href="/admin?code=123456">Trang quản trị demo</a></p>
        `);
    }

    res.status(200).send('<h1>Trang quản trị</h1><p>Bạn đã truy cập thành công.</p>');
});

// Trang thống kê
app.get('/stats', (req, res) => {
    res.status(200).send(`
        <h1>Thống kê máy chủ</h1>
        <p>Tổng số request đã nhận: ${requestCount}</p>
    `);
});

// Middleware xử lý đường dẫn không tồn tại
app.use((req, res) => {
    res.status(404).send('<h1>404 - Not Found</h1><p>Trang bạn yêu cầu không tồn tại.</p>');
});

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});