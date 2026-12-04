const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3006;

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Middleware xử lý lỗi dữ liệu đầu vào
function validateScores(req, res, next) {
    const { name, regular, midterm, finalExam } = req.body;

    if (!name || !name.trim()) {
        return res.status(400).render('index', {
            error: 'Vui lòng nhập họ tên.',
            form: req.body
        });
    }

    const scores = [regular, midterm, finalExam];

    if (scores.some(value =>
        value === undefined || value.trim() === '' ||
        !Number.isFinite(Number(value)) ||
        Number(value) < 0 || Number(value) > 10
    )) {
        return res.status(400).render('index', {
            error: 'Điểm phải là số từ 0 đến 10.',
            form: req.body
        });
    }

    next();
}

// Trang nhập điểm
app.get('/', (req, res) => {
    res.status(200).render('index', {
        form: {},
        error: null
    });
});

// Nhận dữ liệu và tính điểm
app.post('/calculate', validateScores, (req, res) => {
    const { name, regular, midterm, finalExam } = req.body;

    const average =
        Number(regular) * 0.2 +
        Number(midterm) * 0.3 +
        Number(finalExam) * 0.5;

    let classification;

    if (average >= 8) classification = 'Giỏi';
    else if (average >= 6.5) classification = 'Khá';
    else if (average >= 5) classification = 'Trung bình';
    else classification = 'Yếu';

    res.status(200).render('result', {
        name: name.trim(),
        regular: Number(regular),
        midterm: Number(midterm),
        finalExam: Number(finalExam),
        average: average.toFixed(2),
        classification
    });
});

// Middleware xử lý trang không tồn tại
app.use((req, res) => {
    res.status(404).send('<h1>404 - Không tìm thấy trang</h1><a href="/">Quay lại</a>');
});

// Middleware xử lý lỗi chung
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('<h1>500 - Lỗi máy chủ</h1>');
});

app.listen(PORT, () => {
    console.log(`Ứng dụng đang chạy tại http://localhost:${PORT}`);
});