
const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');

const app = express();
const PORT = 3007;

// Cấu hình Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware xử lý dữ liệu biểu mẫu
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Middleware ghi nhật ký request
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
    next();
});

// Phục vụ CSS
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/books', bookRoutes);
app.get('/', (req, res) => res.redirect('/books'));

// Xử lý URL không tồn tại
app.use((req, res) => {
    res.status(404).send('404 - Không tìm thấy trang yêu cầu.');
});

// Middleware xử lý lỗi
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Đã xảy ra lỗi máy chủ.');
});

app.listen(PORT, () => {
    console.log(`Ứng dụng chạy tại http://localhost:${PORT}`);
});
