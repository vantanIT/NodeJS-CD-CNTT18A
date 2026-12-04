
const books = [
    { id: 1, title: "Dế Mèn Phiêu Lưu Ký", author: "Tô Hoài", category: "Văn học", year: 1941, quantity: 10 },
    { id: 2, title: "Truyện Kiều", author: "Nguyễn Du", category: "Văn học", year: 1820, quantity: 8 },
    { id: 3, title: "Lão Hạc", author: "Nam Cao", category: "Truyện ngắn", year: 1943, quantity: 12 },
    { id: 4, title: "Số Đỏ", author: "Vũ Trọng Phụng", category: "Tiểu thuyết", year: 1936, quantity: 7 },
    { id: 5, title: "Tắt Đèn", author: "Ngô Tất Tố", category: "Tiểu thuyết", year: 1939, quantity: 9 },
    { id: 6, title: "Nhà Giả Kim", author: "Paulo Coelho", category: "Tiểu thuyết", year: 1988, quantity: 6 },
    { id: 7, title: "Đắc Nhân Tâm", author: "Dale Carnegie", category: "Kỹ năng", year: 1936, quantity: 11 },
    { id: 8, title: "Tuổi Trẻ Đáng Giá Bao Nhiêu", author: "Rosie Nguyễn", category: "Kỹ năng", year: 2016, quantity: 5 },
    { id: 9, title: "Harry Potter và Hòn Đá Phù Thủy", author: "J. K. Rowling", category: "Fantasy", year: 1997, quantity: 4 },
    { id: 10, title: "Không Gia Đình", author: "Hector Malot", category: "Tiểu thuyết", year: 1878, quantity: 8 }
];

function getAllBooks() {
    return books;
}

function getBookById(id) {
    return books.find(book => book.id === Number(id));
}

function addBook(book) {
    const newId = books.length
        ? Math.max(...books.map(item => item.id)) + 1
        : 1;

    books.push({ id: newId, ...book });
}

function updateBook(id, data) {
    const book = getBookById(id);
    if (!book) return false;

    Object.assign(book, data);
    return true;
}

function deleteBook(id) {
    const index = books.findIndex(book => book.id === Number(id));
    if (index === -1) return false;

    books.splice(index, 1);
    return true;
}

module.exports = {
    getAllBooks,
    getBookById,
    addBook,
    updateBook,
    deleteBook
};
