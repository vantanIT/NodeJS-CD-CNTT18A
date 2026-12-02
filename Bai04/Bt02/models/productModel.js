
const products = [
    {
        id: 1,
        name: 'CodeMate Pro 15',
        price: 18500000,
        category: 'Laptop',
        description: 'Laptop danh cho lap trinh, hoc tap va lam viec da nhiem.',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=85'
    },
    {
        id: 2,
        name: 'Pocket Creator X',
        price: 12900000,
        category: 'Dien thoai',
        description: 'Thiet bi di dong phuc vu chup anh, quay video va sang tao noi dung.',
        image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=85'
    },
    {
        id: 3,
        name: 'FrameShot Mini',
        price: 8900000,
        category: 'Camera',
        description: 'Camera nho gon danh cho nguoi yeu thich nhiep anh va quay video.',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=85'
    },
    {
        id: 4,
        name: 'SoundSpace Studio',
        price: 2450000,
        category: 'Am thanh',
        description: 'Tai nghe chong on phuc vu hoc tap, lam viec va thuong thuc am nhac.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85'
    },
    {
        id: 5,
        name: 'TypeFlow Mechanical',
        price: 1650000,
        category: 'Phu kien',
        description: 'Ban phim co danh cho lap trinh vien va nguoi lam viec voi may tinh.',
        image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=85'
    },
    {
        id: 6,
        name: 'PixelControl Mouse',
        price: 750000,
        category: 'Phu kien',
        description: 'Chuot may tinh gon nhe cho cong viec va hoc tap hang ngay.',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=85'
    },
    {
        id: 7,
        name: 'MotionGrip Gimbal',
        price: 2190000,
        category: 'Quay phim',
        description: 'Phu kien ho tro giu on dinh dien thoai khi quay video.',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=85'
    },
    {
        id: 8,
        name: 'Creator Light 360',
        price: 590000,
        category: 'Anh sang',
        description: 'Den ho tro chup anh san pham va quay video tai nha.',
        image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=800&q=85'
    },
    {
        id: 9,
        name: 'VoiceCast USB',
        price: 1350000,
        category: 'Am thanh',
        description: 'Micro USB danh cho ghi am, hoc truc tuyen va lam noi dung.',
        image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=800&q=85'
    },
    {
        id: 10,
        name: 'MemoryVault SSD',
        price: 1850000,
        category: 'Luu tru',
        description: 'Thiet bi luu tru du lieu phuc vu sao luu anh, video va du an lap trinh.',
        image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=85'
    }
];

function getAll() {
    return products;
}

function getById(id) {
    return products.find(product => product.id === Number(id));
}

function searchByName(name) {
    const keyword = name.toLowerCase();

    return products.filter(product =>
        product.name.toLowerCase().includes(keyword)
    );
}

function filterByPrice(maxPrice) {
    return products.filter(product =>
        product.price <= Number(maxPrice)
    );
}

module.exports = {
    getAll,
    getById,
    searchByName,
    filterByPrice
};
