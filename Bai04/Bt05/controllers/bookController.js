
const Book = require('../models/bookModel');

exports.getAllBooks = (req, res) => {
    const keyword = (req.query.keyword || '').trim().toLowerCase();

    const books = Book.getAllBooks().filter(book =>
        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword) ||
        book.category.toLowerCase().includes(keyword)
    );

    res.render('index', {
        books,
        keyword,
        title: 'Quản lý thư viện'
    });
};

exports.getBookDetail = (req, res) => {
    const book = Book.getBookById(req.params.id);

    if (!book) {
        return res.status(404).render('detail', {
            book: null,
            title: 'Không tìm thấy sách'
        });
    }

    res.render('detail', {
        book,
        title: book.title
    });
};

exports.showAddForm = (req, res) => {
    res.render('form', {
        book: null,
        errors: [],
        action: '/books/add',
        title: 'Thêm sách'
    });
};

exports.addBook = (req, res) => {
    const { title, author, category, year, quantity } = req.body;
    const errors = validateBook(req.body);

    if (errors.length) {
        return res.status(400).render('form', {
            book: req.body,
            errors,
            action: '/books/add',
            title: 'Thêm sách'
        });
    }

    Book.addBook({
        title: title.trim(),
        author: author.trim(),
        category: category.trim(),
        year: Number(year),
        quantity: Number(quantity)
    });

    res.redirect('/books');
};

exports.showEditForm = (req, res) => {
    const book = Book.getBookById(req.params.id);

    if (!book) {
        return res.status(404).send('Không tìm thấy sách.');
    }

    res.render('form', {
        book,
        errors: [],
        action: `/books/${book.id}/edit`,
        title: 'Sửa thông tin sách'
    });
};

exports.updateBook = (req, res) => {
    const book = Book.getBookById(req.params.id);

    if (!book) {
        return res.status(404).send('Không tìm thấy sách.');
    }

    const errors = validateBook(req.body);

    if (errors.length) {
        return res.status(400).render('form', {
            book: { ...req.body, id: book.id },
            errors,
            action: `/books/${book.id}/edit`,
            title: 'Sửa thông tin sách'
        });
    }

    Book.updateBook(book.id, {
        title: req.body.title.trim(),
        author: req.body.author.trim(),
        category: req.body.category.trim(),
        year: Number(req.body.year),
        quantity: Number(req.body.quantity)
    });

    res.redirect('/books');
};

exports.deleteBook = (req, res) => {
    Book.deleteBook(req.params.id);
    res.redirect('/books');
};

function validateBook(data) {
    const errors = [];
    const title = (data.title || '').trim();
    const author = (data.author || '').trim();
    const category = (data.category || '').trim();
    const year = Number(data.year);
    const quantity = Number(data.quantity);

    if (!title) errors.push('Tên sách không được để trống.');
    if (!author) errors.push('Tên tác giả không được để trống.');
    if (!category) errors.push('Thể loại không được để trống.');

    if (!Number.isInteger(year) || year < 1 || year > new Date().getFullYear()) {
        errors.push('Năm xuất bản không hợp lệ.');
    }

    if (!Number.isInteger(quantity) || quantity < 0) {
        errors.push('Số lượng phải là số nguyên không âm.');
    }

    return errors;
}
