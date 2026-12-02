
const path = require('path');
const Product = require('../models/productModel');

// Hien thi giao dien danh sach
function getProducts(req, res) {
    res.sendFile(path.join(__dirname, '../views/products.html'));
}

// Lay toan bo san pham
function getAllProducts(req, res) {
    res.json(Product.getAll());
}

// Hien thi giao dien chi tiet
function getProductDetail(req, res) {
    const product = Product.getById(req.params.id);

    if (!product) {
        return res.status(404).send('404 - Khong tim thay san pham.');
    }

    res.sendFile(path.join(__dirname, '../views/detail.html'));
}

// Lay du lieu chi tiet san pham
function getProductById(req, res) {
    const product = Product.getById(req.params.id);

    if (!product) {
        return res.status(404).json({
            message: 'Khong tim thay san pham!'
        });
    }

    res.json(product);
}

// Tim kiem theo ten
function searchProducts(req, res) {
    const name = req.query.name;

    if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
            message: 'Vui long nhap ten san pham can tim.'
        });
    }

    const results = Product.searchByName(name.trim());

    if (results.length === 0) {
        return res.status(404).json({
            message: 'Khong tim thay san pham phu hop.'
        });
    }

    res.json(results);
}

// Loc theo gia toi da
function filterProducts(req, res) {
    const maxPrice = req.query.maxPrice;

    if (
        typeof maxPrice !== 'string' ||
        maxPrice.trim() === '' ||
        !Number.isFinite(Number(maxPrice)) ||
        Number(maxPrice) < 0
    ) {
        return res.status(400).json({
            message: 'Gia toi da khong hop le.'
        });
    }

    const results = Product.filterByPrice(maxPrice);

    if (results.length === 0) {
        return res.status(404).json({
            message: 'Khong co san pham trong muc gia nay.'
        });
    }

    res.json(results);
}

module.exports = {
    getProducts,
    getAllProducts,
    getProductDetail,
    getProductById,
    searchProducts,
    filterProducts
};
