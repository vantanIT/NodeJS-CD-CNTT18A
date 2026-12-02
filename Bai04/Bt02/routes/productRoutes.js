
const express = require('express');
const router = express.Router();

const productController = require('../controllers/productController');

// Trang danh sach san pham
router.get('/', (req, res) => res.redirect('/products'));
router.get('/products', productController.getProducts);

// API du lieu san pham
router.get('/api/products', productController.getAllProducts);
router.get('/api/products/:id', productController.getProductById);

// Tim kiem va loc
router.get('/search', productController.searchProducts);
router.get('/filter', productController.filterProducts);

// Trang chi tiet
router.get('/products/:id', productController.getProductDetail);

module.exports = router;
