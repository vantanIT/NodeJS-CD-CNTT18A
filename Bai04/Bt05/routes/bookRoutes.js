
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

// Danh sách và tìm kiếm sách
router.get('/', bookController.getAllBooks);

// Thêm sách
router.get('/add', bookController.showAddForm);
router.post('/add', bookController.addBook);

// Chi tiết sách
router.get('/:id', bookController.getBookDetail);

// Sửa sách
router.get('/:id/edit', bookController.showEditForm);
router.post('/:id/edit', bookController.updateBook);

// Xóa sách
router.post('/:id/delete', bookController.deleteBook);

module.exports = router;
