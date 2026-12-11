const express = require('express');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.originalUrl}`);
    next();
});

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'API quản lý công việc hằng ngày',
        endpoint: '/api/tasks'
    });
});

app.use('/api/tasks', taskRoutes);

app.use((req, res) => {
    res.status(404).json({ message: 'Không tìm thấy endpoint' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ message: 'Lỗi máy chủ nội bộ' });
});

app.listen(PORT, () => {
    console.log(`API đang chạy tại cổng ${PORT}`);
});