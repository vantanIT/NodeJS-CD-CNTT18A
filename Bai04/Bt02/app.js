
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3004;

// Cho phep truy cap CSS va tai nguyen tinh
app.use(express.static(path.join(__dirname, 'public')));

// Ket noi Router
const productRoutes = require('./routes/productRoutes');
app.use('/', productRoutes);

// Xu ly loi 404
app.use((req, res) => {
    res.status(404).send(`
        <!DOCTYPE html>
        <html lang="vi">
        <head>
            <meta charset="UTF-8">
            <title>404 - Not Found</title>
        </head>
        <body>
            <h1>404 - Khong tim thay trang</h1>
            <a href="/products">Quay lai cua hang</a>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log('================================');
    console.log('TAN TECH LAB');
    console.log(`Website: http://localhost:${PORT}`);
    console.log('================================');
});
