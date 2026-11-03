/* HIULY FLOWER MARKETPLACE - ADVANCED MULTI-VENDOR APPLICATION LOGIC (HÀ NỘI & BÁN KÍNH < 80KM) */

// =============================================================================
// 1. HELPER FUNCTIONS & GEOGRAPHIC DISTANCE ENGINE (HAVERSINE & DISTANCE MATRIX)
// =============================================================================
function removeVietnameseTones(str) {
    if (!str) return '';
    str = str.toLowerCase();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
    str = str.replace(/đ/g, 'd');
    return str;
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

// HAVERSINE FORMULA CALCULATES ACCURATE DISTANCE IN KM
function calculateHaversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in KM
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return parseFloat((R * c).toFixed(1));
}

// DELIVERY SPEED ESTIMATE BASED ON DISTANCE (<80KM)
function getDeliverySpeedEstimate(distanceKm) {
    if (distanceKm <= 5) return { time: '45 phút - 1 giờ', badge: '🚀 Hỏa tốc 45p' };
    if (distanceKm <= 15) return { time: '1 - 2 giờ', badge: '⚡ Giao 1-2h' };
    if (distanceKm <= 40) return { time: '2 - 3 giờ', badge: '💐 Giao 2-3h' };
    if (distanceKm <= 80) return { time: '3 - 4 giờ', badge: '🚛 Vùng ven < 4h' };
    return { time: 'Trong ngày', badge: 'Quá 80km' };
}

// HÀ NỘI & SURROUNDING PROVINCES (<80KM) LOCATIONS
const HANOI_REGIONS = {
    'hoankiem': { name: 'Quận Hoàn Kiếm, Hà Nội (Trung tâm)', lat: 21.0285, lng: 105.8542 },
    'caugiay': { name: 'Quận Cầu Giấy, Hà Nội', lat: 21.0333, lng: 105.7944 },
    'dongda': { name: 'Quận Đống Đa, Hà Nội', lat: 21.0181, lng: 105.8299 },
    'badinh': { name: 'Quận Ba Đình, Hà Nội', lat: 21.0341, lng: 105.8244 },
    'haibatrung': { name: 'Quận Hai Bà Trưng, Hà Nội', lat: 21.0090, lng: 105.8522 },
    'tayho': { name: 'Quận Tây Hồ, Hà Nội', lat: 21.0667, lng: 105.8250 },
    'thanhxuan': { name: 'Quận Thanh Xuân, Hà Nội', lat: 20.9989, lng: 105.8083 },
    'namtuliem': { name: 'Quận Nam Từ Liêm, Hà Nội', lat: 21.0133, lng: 105.7667 },
    'hadong': { name: 'Quận Hà Đông, Hà Nội', lat: 20.9722, lng: 105.7733 },
    'longbien': { name: 'Quận Long Biên, Hà Nội', lat: 21.0417, lng: 105.8833 },
    'gialam': { name: 'Huyện Gia Lâm, Hà Nội', lat: 21.0167, lng: 105.9333 },
    'donganh': { name: 'Huyện Đông Anh, Hà Nội', lat: 21.1333, lng: 105.8500 },
    'bacninh': { name: 'TP. Bắc Ninh (Lân cận ~32km)', lat: 21.1861, lng: 106.0763 },
    'hungyen': { name: 'Văn Giang, Hưng Yên (Lân cận ~25km)', lat: 20.9417, lng: 105.9583 },
    'vinhphuc': { name: 'TP. Vĩnh Yên, Vĩnh Phúc (Lân cận ~55km)', lat: 21.3089, lng: 105.6047 },
    'hanam': { name: 'Phủ Lý, Hà Nam (Lân cận ~60km)', lat: 20.5450, lng: 105.9125 }
};

// =============================================================================
// 2. 15 FLORIST SHOPS (PRESERVED ALL REAL SHOPS ACROSS HANOI & < 80KM)
// =============================================================================
const VENDORS = [
    {
        id: 'vnd-01',
        shopName: 'Mộc Florist',
        slug: 'moc-florist',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 5.0,
        soldCount: 3820,
        chatResponseRate: 99,
        districtKey: 'hoankiem',
        districtName: 'Hoàn Kiếm, Hà Nội',
        lat: 21.0285,
        lng: 105.8542,
        address: 'Số 28 Tràng Tiền, Hoàn Kiếm, Hà Nội',
        avatar: 'assets/images/flower_1.png',
        banner: 'assets/images/QAIE7805.WEBP',
        bio: 'Mộc Florist - Thiết kế hoa tươi phong cách mộc mạc, tinh tế giữa lòng phố cổ Hà Nội. Cam kết hoa cắm mới 100%.',
        commissionRate: 8.0,
        walletBalance: 16400000,
        walletPending: 2850000,
        bankName: 'Vietcombank',
        bankAccountNo: '0071000987654',
        bankAccountName: 'NGUYEN MINH DUC',
        cccd: '001198004521'
    },
    {
        id: 'vnd-02',
        shopName: 'Rosy',
        slug: 'rosy-flower',
        badge: 'favorite',
        badgeText: 'YÊU THÍCH',
        rating: 4.9,
        soldCount: 2950,
        chatResponseRate: 98,
        districtKey: 'caugiay',
        districtName: 'Cầu Giấy, Hà Nội',
        lat: 21.0333,
        lng: 105.7944,
        address: '102 Cầu Giấy, Quan Hoa, Cầu Giấy, Hà Nội',
        avatar: 'assets/images/flower_2.png',
        banner: 'assets/images/QAIE7805.WEBP',
        bio: 'Rosy Flower - Thế giới hoa hồng nhập khẩu Ecuador & hoa bó hiện đại cho giới trẻ Thủ Đô.',
        commissionRate: 8.0,
        walletBalance: 12200000,
        walletPending: 1950000,
        bankName: 'Techcombank',
        bankAccountNo: '19034567890011',
        bankAccountName: 'TRAN THI MAI',
        cccd: '001199002345'
    },
    {
        id: 'vnd-03',
        shopName: 'Lan Hồ Điệp Thăng Long',
        slug: 'lan-ho-diep-thang-long',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 5.0,
        soldCount: 1840,
        chatResponseRate: 100,
        districtKey: 'tayho',
        districtName: 'Tây Hồ, Hà Nội',
        lat: 21.0667,
        lng: 105.8250,
        address: '56 Quảng An, Tây Hồ, Hà Nội',
        avatar: 'assets/images/flower_4.png',
        banner: 'assets/images/KBDP2195.WEBP',
        bio: 'Chuyên chậu Lan Hồ Điệp Đà Lạt và Đài Loan tuyển chọn hạng A+, kiêu sa cho tư gia và sự kiện cao cấp.',
        commissionRate: 8.0,
        walletBalance: 28900000,
        walletPending: 4200000,
        bankName: 'MBBank',
        bankAccountNo: '8888000012345',
        bankAccountName: 'LE VAN LONG',
        cccd: '001192003412'
    },
    {
        id: 'vnd-04',
        shopName: 'Hoa Tươi Hà Thành',
        slug: 'hoa-tuoi-ha-thanh',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 4.9,
        soldCount: 3120,
        chatResponseRate: 97,
        districtKey: 'dongda',
        districtName: 'Đống Đa, Hà Nội',
        lat: 21.0181,
        lng: 105.8299,
        address: '158 Xã Đàn, Nam Đồng, Đống Đa, Hà Nội',
        avatar: 'assets/images/ALYN0242.WEBP',
        banner: 'assets/images/BSDE4657.WEBP',
        bio: 'Hoa Tươi Hà Thành - Địa chỉ hoa tươi uy tín hơn 10 năm tại Đống Đa. Giao hoa hỏa tốc 45 phút.',
        commissionRate: 8.0,
        walletBalance: 15300000,
        walletPending: 2100000,
        bankName: 'VietinBank',
        bankAccountNo: '101889977665',
        bankAccountName: 'PHAM QUANG HUY',
        cccd: '001195007890'
    },
    {
        id: 'vnd-05',
        shopName: 'L’Amour Florist',
        slug: 'lamour-florist',
        badge: 'favorite',
        badgeText: 'YÊU THÍCH',
        rating: 5.0,
        soldCount: 2410,
        chatResponseRate: 99,
        districtKey: 'badinh',
        districtName: 'Ba Đình, Hà Nội',
        lat: 21.0341,
        lng: 105.8244,
        address: '45 Kim Mã, Ba Đình, Hà Nội',
        avatar: 'assets/images/AMRO4083.WEBP',
        banner: 'assets/images/BENO5792.WEBP',
        bio: 'L’Amour - Nghệ thuật cắm hoa phong cách Pháp lãng mạn, tinh tế và ngọt ngào.',
        commissionRate: 8.0,
        walletBalance: 18700000,
        walletPending: 3100000,
        bankName: 'ACB',
        bankAccountNo: '2345678910',
        bankAccountName: 'HOANG THU TRANG',
        cccd: '001197008811'
    },
    {
        id: 'vnd-06',
        shopName: 'Flora Studio',
        slug: 'flora-studio',
        badge: 'favorite',
        badgeText: 'YÊU THÍCH',
        rating: 4.8,
        soldCount: 1980,
        chatResponseRate: 96,
        districtKey: 'haibatrung',
        districtName: 'Hai Bà Trưng, Hà Nội',
        lat: 21.0090,
        lng: 105.8522,
        address: '89 Phố Huế, Ngô Thì Nhậm, Hai Bà Trưng, Hà Nội',
        avatar: 'assets/images/APVR7399.WEBP',
        banner: 'assets/images/CHTQ7045.WEBP',
        bio: 'Studio hoa thiết kế riêng cho sinh nhật, kỷ niệm, đám cưới và tiệc chúc mừng sang trọng.',
        commissionRate: 8.0,
        walletBalance: 9800000,
        walletPending: 1450000,
        bankName: 'VPBank',
        bankAccountNo: '1567890123',
        bankAccountName: 'VU HOANG NAM',
        cccd: '001194005522'
    },
    {
        id: 'vnd-07',
        shopName: 'Bella Flower',
        slug: 'bella-flower',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 5.0,
        soldCount: 2210,
        chatResponseRate: 99,
        districtKey: 'thanhxuan',
        districtName: 'Thanh Xuân, Hà Nội',
        lat: 20.9989,
        lng: 105.8083,
        address: '210 Nguyễn Trãi, Thanh Xuân, Hà Nội',
        avatar: 'assets/images/ARXG0383.WEBP',
        banner: 'assets/images/BHJL5754.WEBP',
        bio: 'Bella Flower - Nơi kết nối cảm xúc yêu thương bằng hoa tươi cao cấp mỗi ngày.',
        commissionRate: 8.0,
        walletBalance: 14100000,
        walletPending: 2400000,
        bankName: 'BIDV',
        bankAccountNo: '2151000888999',
        bankAccountName: 'DANG THI LINH',
        cccd: '001196009944'
    },
    {
        id: 'vnd-08',
        shopName: 'An Nhiên Florist',
        slug: 'an-nhien-florist',
        badge: 'favorite',
        badgeText: 'YÊU THÍCH',
        rating: 4.9,
        soldCount: 1670,
        chatResponseRate: 98,
        districtKey: 'namtuliem',
        districtName: 'Nam Từ Liêm, Hà Nội',
        lat: 21.0133,
        lng: 105.7667,
        address: 'Tòa nhà The Sun, Mễ Trì, Nam Từ Liêm, Hà Nội',
        avatar: 'assets/images/AWRF2848.WEBP',
        banner: 'assets/images/CEEX5229.WEBP',
        bio: 'Tone hoa mộc, hoa pastel thanh lịch mang năng lượng an yên tới người nhận.',
        commissionRate: 8.0,
        walletBalance: 11500000,
        walletPending: 1800000,
        bankName: 'Vietcombank',
        bankAccountNo: '0071000456789',
        bankAccountName: 'DO AN NHIEN',
        cccd: '001193006677'
    },
    {
        id: 'vnd-09',
        shopName: 'Sen Garden',
        slug: 'sen-garden',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 4.8,
        soldCount: 1490,
        chatResponseRate: 97,
        districtKey: 'hadong',
        districtName: 'Hà Đông, Hà Nội',
        lat: 20.9722,
        lng: 105.7733,
        address: '78 Quang Trung, Hà Đông, Hà Nội',
        avatar: 'assets/images/BAZT0929.WEBP',
        banner: 'assets/images/BELK4580.WEBP',
        bio: 'Chuyên hoa tươi truyền thống kết hợp hiện đại, hoa sen Tây Hồ mùa hạ và hoa giỏ quà biếu.',
        commissionRate: 8.0,
        walletBalance: 8600000,
        walletPending: 1300000,
        bankName: 'Techcombank',
        bankAccountNo: '190334455667',
        bankAccountName: 'NGUYEN VAN QUAN',
        cccd: '001191001122'
    },
    {
        id: 'vnd-10',
        shopName: 'Hương Sắc Việt',
        slug: 'huong-sac-viet',
        badge: 'favorite',
        badgeText: 'YÊU THÍCH',
        rating: 4.9,
        soldCount: 1830,
        chatResponseRate: 98,
        districtKey: 'longbien',
        districtName: 'Long Biên, Hà Nội',
        lat: 21.0417,
        lng: 105.8833,
        address: '135 Nguyễn Văn Cừ, Bồ Đề, Long Biên, Hà Nội',
        avatar: 'assets/images/BBKT1695.WEBP',
        banner: 'assets/images/HABU2994.WEBP',
        bio: 'Giao hoa nhanh khu vực Long Biên và Gia Lâm trong 30-45 phút, phục vụ tận tâm.',
        commissionRate: 8.0,
        walletBalance: 10200000,
        walletPending: 1650000,
        bankName: 'VietinBank',
        bankAccountNo: '102877665544',
        bankAccountName: 'TRAN HUONG LY',
        cccd: '001198007733'
    },
    {
        id: 'vnd-11',
        shopName: 'Gia Lâm Flower House',
        slug: 'gia-lam-flower-house',
        badge: 'favorite',
        badgeText: 'YÊU THÍCH',
        rating: 4.8,
        soldCount: 1120,
        chatResponseRate: 95,
        districtKey: 'gialam',
        districtName: 'Gia Lâm, Hà Nội',
        lat: 21.0167,
        lng: 105.9333,
        address: 'Vinhomes Ocean Park 1, Đa Tốn, Gia Lâm, Hà Nội',
        avatar: 'assets/images/BFHZ2367.WEBP',
        banner: 'assets/images/flower_1.png',
        bio: 'Tiệm hoa tại đại đô thị Ocean Park, phục vụ cư dân và khu vực lân cận nhanh chóng.',
        commissionRate: 8.0,
        walletBalance: 7400000,
        walletPending: 950000,
        bankName: 'MBBank',
        bankAccountNo: '999911223344',
        bankAccountName: 'BUI THI HUYEN',
        cccd: '001199004455'
    },
    {
        id: 'vnd-12',
        shopName: 'Đông Anh Florist',
        slug: 'dong-anh-florist',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 4.8,
        soldCount: 960,
        chatResponseRate: 96,
        districtKey: 'donganh',
        districtName: 'Đông Anh, Hà Nội',
        lat: 21.1333,
        lng: 105.8500,
        address: 'Tổ 4 Thị Trấn Đông Anh, Hà Nội',
        avatar: 'assets/images/BUSR3608.WEBP',
        banner: 'assets/images/CESL5282.WEBP',
        bio: 'Cung cấp hoa tươi cắt cành từ vườn làng hoa Mê Linh & hoa nhập cao cấp.',
        commissionRate: 8.0,
        walletBalance: 6800000,
        walletPending: 820000,
        bankName: 'Agribank',
        bankAccountNo: '1300205566778',
        bankAccountName: 'NGUYEN TIEN DUNG',
        cccd: '001190003366'
    },
    {
        id: 'vnd-13',
        shopName: 'Bắc Ninh Rose Boutique',
        slug: 'bac-ninh-rose-boutique',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 5.0,
        soldCount: 1540,
        chatResponseRate: 99,
        districtKey: 'bacninh',
        districtName: 'TP. Bắc Ninh (~32km)',
        lat: 21.1861,
        lng: 106.0763,
        address: '88 Trần Hưng Đạo, P. Tiền An, TP. Bắc Ninh',
        avatar: 'assets/images/BZTN0451.WEBP',
        banner: 'assets/images/IMG_E1328.JPG',
        bio: 'Điểm đến hoa tươi uy tín bậc nhất Kinh Bắc, liên kết hỏa tốc với sàn HIULY.',
        commissionRate: 8.0,
        walletBalance: 13900000,
        walletPending: 2200000,
        bankName: 'Vietcombank',
        bankAccountNo: '0071000889900',
        bankAccountName: 'VU THI BICH NGOC',
        cccd: '027195001234'
    },
    {
        id: 'vnd-14',
        shopName: 'Ecopark Flora Hưng Yên',
        slug: 'ecopark-flora-hung-yen',
        badge: 'favorite',
        badgeText: 'YÊU THÍCH',
        rating: 4.9,
        soldCount: 1380,
        chatResponseRate: 98,
        districtKey: 'hungyen',
        districtName: 'Văn Giang, Hưng Yên (~25km)',
        lat: 20.9417,
        lng: 105.9583,
        address: 'Phố Trúc, KĐT Ecopark, Văn Giang, Hưng Yên',
        avatar: 'assets/images/CARA1559.WEBP',
        banner: 'assets/images/CIXD2083.WEBP',
        bio: 'Nghệ thuật hoa xanh mát từ thành phố triệu cây xanh Ecopark, giao nhanh vùng ven Hà Nội.',
        commissionRate: 8.0,
        walletBalance: 11200000,
        walletPending: 1600000,
        bankName: 'Techcombank',
        bankAccountNo: '190388776655',
        bankAccountName: 'TRAN DUC ANH',
        cccd: '033196008899'
    },
    {
        id: 'vnd-15',
        shopName: 'HiuLy Signature Luxury',
        slug: 'hiuly-signature-luxury',
        badge: 'mall',
        badgeText: 'MALL',
        rating: 5.0,
        soldCount: 2750,
        chatResponseRate: 100,
        districtKey: 'hoankiem',
        districtName: 'Hoàn Kiếm, Hà Nội',
        lat: 21.0285,
        lng: 105.8542,
        address: 'Số 1 Phố Tràng Tiền, Hoàn Kiếm, Hà Nội',
        avatar: 'assets/images/flower_4.png',
        banner: 'assets/images/SAJB7100.WEBP',
        bio: 'HiuLy Signature - BST hoa nghệ thuật độc quyền cao cấp nhất sàn HIULY. Cam kết cắm bởi Master Florist.',
        commissionRate: 8.0,
        walletBalance: 35600000,
        walletPending: 5800000,
        bankName: 'MBBank',
        bankAccountNo: '999988886666',
        bankAccountName: 'HIULY FLOWER MARKETPLACE',
        cccd: '001190001234'
    }
];

// =============================================================================
// 3. FULL CATALOG OF 36 FLOWER PRODUCTS (SMART PRICING > 100K - REQUIREMENT 5)
// =============================================================================
const ALL_36_PRODUCTS = [
    {
        id: 'fl-01',
        vendorId: 'vnd-01',
        title: 'Bó Hoa Hồng Baby Phấn Khổng Lồ Sweet Romance',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 185000,
        oldPrice: 230000,
        rating: 5.0,
        soldCount: 1420,
        image: 'assets/images/ABRO9238.WEBP',
        meaning: 'Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ trắng kiêu sa, biểu tượng tình yêu ngọt ngào thuần khiết.',
        isFlashSale: true,
        stock: 35,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-02',
        vendorId: 'vnd-02',
        title: 'Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 280000,
        oldPrice: 340000,
        rating: 4.9,
        soldCount: 980,
        image: 'assets/images/AGUI6457.JPG',
        meaning: 'Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng, cát tường và cẩm chướng xanh bơ.',
        isFlashSale: true,
        stock: 20,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-03',
        vendorId: 'vnd-03',
        title: 'Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng Nghệ Thuật',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 460000,
        oldPrice: 550000,
        rating: 5.0,
        soldCount: 640,
        image: 'assets/images/AKGG4782.WEBP',
        meaning: 'Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát và rum trắng quý phái cho không gian sang trọng.',
        isFlashSale: false,
        stock: 15,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-04',
        vendorId: 'vnd-04',
        title: 'Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 320000,
        oldPrice: 390000,
        rating: 4.9,
        soldCount: 820,
        image: 'assets/images/ALYN0242.WEBP',
        meaning: 'Tone màu hoàng kim ấm áp kết hợp hoa thược dược phấn, lan vũ nữ rực rỡ và hồng cappuccino mang lại thịnh vượng ngày khai trương.',
        isFlashSale: true,
        stock: 22,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-05',
        vendorId: 'vnd-05',
        title: 'Giỏ Hoa Cẩm Tú Cầu Xanh Lam & Hồng Phấn Mad Hatter',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 380000,
        oldPrice: 460000,
        rating: 5.0,
        soldCount: 1150,
        image: 'assets/images/AMRO4083.WEBP',
        meaning: 'Giỏ hoa mây đan tròn đầy ắp cẩm tú cầu xanh đại dương bồng bềnh phối cùng hồng phấn Juliet ngọt ngào, món quà tri ân tinh tế.',
        isFlashSale: true,
        stock: 28,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-06',
        vendorId: 'vnd-06',
        title: 'Giỏ Gỗ Hoa Hồng Môn Tím & Thược Dược Phấn Zen',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 350000,
        oldPrice: 420000,
        rating: 4.9,
        soldCount: 530,
        image: 'assets/images/APVR7399.WEBP',
        meaning: 'Giỏ gỗ mộc mạc cắm nghệ thuật hoa hồng môn tím cánh cong, thược dược và cẩm tú cầu dịu dàng cho bàn làm việc.',
        isFlashSale: false,
        stock: 18,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-07',
        vendorId: 'vnd-07',
        title: 'Bó Hoa Lan Vanda Tím & Thược Dược Phấn Khai Trương',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 520000,
        oldPrice: 650000,
        rating: 5.0,
        soldCount: 710,
        image: 'assets/images/ARXG0383.WEBP',
        meaning: 'Hoa Lan Vanda tím quý phái hòa quyện cẩm tú cầu trắng và thược dược phấn, biểu trưng cho sự uy tín và thành công bền vững.',
        isFlashSale: false,
        stock: 12,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-08',
        vendorId: 'vnd-08',
        title: 'Bó Hoa Hồng Đỏ Nhung & Cẩm Tú Cầu Trắng Meet Flora',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 290000,
        oldPrice: 360000,
        rating: 5.0,
        soldCount: 1680,
        image: 'assets/images/AWRF2848.WEBP',
        meaning: 'Hồng đỏ Ecuador nhung thắm phối cẩm tú cầu trắng tuyết tinh khôi, thông điệp tình yêu mãnh liệt và duy nhất.',
        isFlashSale: true,
        stock: 40,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-09',
        vendorId: 'vnd-03',
        title: 'Bó Hoa Hồng Tỉ Muội Cánh Sen Điểm Lan Hồ Điệp Trắng',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 310000,
        oldPrice: 380000,
        rating: 4.9,
        soldCount: 890,
        image: 'assets/images/BADA1113.WEBP',
        meaning: 'Rực rỡ với hàng trăm bông hồng tỉ muội hồng cánh sen điểm xuyết cánh lan hồ điệp trắng kiêu sa, bọc giấy chấm bi nữ tính.',
        isFlashSale: false,
        stock: 25,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-10',
        vendorId: 'vnd-09',
        title: 'Bó Hoa Chuông Tím Campanula Huyền Bí',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 260000,
        oldPrice: 320000,
        rating: 4.8,
        soldCount: 670,
        image: 'assets/images/BAZT0929.WEBP',
        meaning: 'Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định, lòng biết ơn và sự lãng mạn sâu sắc.',
        isFlashSale: true,
        stock: 20,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-11',
        vendorId: 'vnd-01',
        title: 'Bó Hoa Hồng Đỏ Nhung Gói Giấy Nhăn Cherry Flora',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 195000,
        oldPrice: 240000,
        rating: 5.0,
        soldCount: 1520,
        image: 'assets/images/BBDH7262.WEBP',
        meaning: 'Hồng đỏ nhung cánh xoắn cổ điển bọc giấy nhăn trắng phồng độc đáo phong cách Hàn Quốc, lời hẹn ước bền lâu.',
        isFlashSale: true,
        stock: 30,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-12',
        vendorId: 'vnd-10',
        title: 'Bó Hoa Mẫu Đơn Trắng Kem & Phối Ren Tiểu Thư',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 460000,
        oldPrice: 550000,
        rating: 5.0,
        soldCount: 790,
        image: 'assets/images/BBKT1695.WEBP',
        meaning: 'Mẫu đơn trắng kem bồng bềnh quý phái viền ren hoa tinh xảo, tuyệt phẩm dành riêng cho người phụ nữ thanh lịch.',
        isFlashSale: false,
        stock: 14,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-13',
        vendorId: 'vnd-09',
        title: 'Bó Hoa Lay Ơn Tím Khói & Tulip Xanh Khói Huyền Ảo',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 280000,
        oldPrice: 340000,
        rating: 4.9,
        soldCount: 640,
        image: 'assets/images/BELK4580.WEBP',
        meaning: 'Sự phối hợp màu tím khói và xanh lavender độc nhất vô nhị từ lay ơn tím, tulip và hoa hồng khói sang chảnh.',
        isFlashSale: true,
        stock: 16,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-14',
        vendorId: 'vnd-05',
        title: 'Giỏ Hoa Mây Cẩm Tú Cầu Xanh Biển & Hoa Chuông',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 360000,
        oldPrice: 430000,
        rating: 5.0,
        soldCount: 780,
        image: 'assets/images/BENO5792.WEBP',
        meaning: 'Giỏ mây trắng thanh khiết kết hợp tú cầu xanh biển pastel và chuông tím dịu mát cho sinh nhật và ngày kỷ niệm.',
        isFlashSale: false,
        stock: 20,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-15',
        vendorId: 'vnd-07',
        title: 'Bó Hoa Thược Dược San Hô & Lan Hồ Điệp Trắng',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 490000,
        oldPrice: 590000,
        rating: 4.9,
        soldCount: 610,
        image: 'assets/images/BHJL5754.WEBP',
        meaning: 'Thược dược màu cam san hô ấm áp hòa quyện cánh lan hồ điệp trắng tinh khôi thanh thoát.',
        isFlashSale: false,
        stock: 15,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-16',
        vendorId: 'vnd-11',
        title: 'Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 175000,
        oldPrice: 220000,
        rating: 4.8,
        soldCount: 840,
        image: 'assets/images/BFHZ2367.WEBP',
        meaning: 'Cúc mẫu đơn bông đại đóa tím khói pastel kết hợp hồng kem dâu ngọt ngào đáng yêu.',
        isFlashSale: true,
        stock: 25,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-17',
        vendorId: 'vnd-02',
        title: 'Bó Hoa Hồng Môn Xanh Dương & Cẩm Chướng Đại Dương',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 310000,
        oldPrice: 380000,
        rating: 4.9,
        soldCount: 520,
        image: 'assets/images/BPWI7818.WEBP',
        meaning: 'Hồng môn xanh đại dương độc lạ phối cùng cẩm chướng xanh biển mang phong cách tươi mát như làn gió đại dương.',
        isFlashSale: false,
        stock: 18,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-18',
        vendorId: 'vnd-04',
        title: 'Bó Hoa Hồng Juliet Triệu Đô & Thược Dược Cam Lửa',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 550000,
        oldPrice: 680000,
        rating: 5.0,
        soldCount: 750,
        image: 'assets/images/BSDE4657.WEBP',
        meaning: 'Hoa hồng triệu đô Juliet màu cam phấn phối thược dược cam lửa mang ý nghĩa tài lộc, phát tài.',
        isFlashSale: true,
        stock: 15,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-19',
        vendorId: 'vnd-12',
        title: 'Bó Hoa Tulip Trắng Thuần Khiết Amsterdam Whisper',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 420000,
        oldPrice: 510000,
        rating: 5.0,
        soldCount: 1120,
        image: 'assets/images/BUSR3608.WEBP',
        meaning: 'Tulip trắng nhập khẩu Hà Lan thân giòn tinh khôi, tượng trưng cho tình yêu chân thành và trong sáng.',
        isFlashSale: true,
        stock: 30,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-20',
        vendorId: 'vnd-08',
        title: 'Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 145000,
        oldPrice: 180000,
        rating: 4.9,
        soldCount: 1350,
        image: 'assets/images/BYTR6058.WEBP',
        meaning: 'Đóa hướng dương vàng óng ả vươn mình đón nắng sớm biểu trưng cho nghị lực và niềm tin vươn lên.',
        isFlashSale: true,
        stock: 45,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-21',
        vendorId: 'vnd-13',
        title: 'Bó Hoa Hồng Phấn Kem Dâu Dịu Dàng Nữ Tính',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 165000,
        oldPrice: 200000,
        rating: 4.8,
        soldCount: 960,
        image: 'assets/images/BZTN0451.WEBP',
        meaning: 'Sự hòa quyện ngọt ngào giữa hồng kem dâu và cẩm chướng viền tím tặng bạn bè và người thân.',
        isFlashSale: false,
        stock: 20,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-22',
        vendorId: 'vnd-06',
        title: 'Giỏ Mây Hoa Thược Dược Phấn & Cúc Tím Mini',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 190000,
        oldPrice: 240000,
        rating: 4.9,
        soldCount: 420,
        image: 'assets/images/CAME3636.WEBP',
        meaning: 'Giỏ hoa tone tím pastel nhỏ xinh điểm xuyết thược dược và hoa cúc đồng nội cho góc học tập.',
        isFlashSale: false,
        stock: 14,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-23',
        vendorId: 'vnd-14',
        title: 'Bó Hoa Cúc Tana Trắng Tinh Khôi Nắng Hạ',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 125000,
        oldPrice: 155000,
        rating: 4.8,
        soldCount: 1890,
        image: 'assets/images/CARA1559.WEBP',
        meaning: 'Cúc Tana nhụy vàng cánh trắng ngây thơ như nụ cười mùa hạ, món quà đáng yêu cho tuổi học trò.',
        isFlashSale: true,
        stock: 50,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-24',
        vendorId: 'vnd-04',
        title: 'Bó Hoa Hồng Juliet Cam Phấn & Hồng Môn Tím',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 480000,
        oldPrice: 590000,
        rating: 4.9,
        soldCount: 680,
        image: 'assets/images/CAVW6039.WEBP',
        meaning: 'Tone màu tím khói lãng mạn kết hợp đóa hoa hồng triệu đô Juliet màu cam phấn.',
        isFlashSale: false,
        stock: 15,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-25',
        vendorId: 'vnd-05',
        title: 'Giỏ Hoa Hồng Kem Dâu & Mao Lương Hồng Phấn',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 320000,
        oldPrice: 390000,
        rating: 4.9,
        soldCount: 620,
        image: 'assets/images/CAVO0512.WEBP',
        meaning: 'Giỏ hoa quai mây cắm hoa mao lương cánh xếp tầng phối hồng kem dâu Pháp thanh lịch.',
        isFlashSale: true,
        stock: 16,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-26',
        vendorId: 'vnd-08',
        title: 'Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 620000,
        oldPrice: 780000,
        rating: 5.0,
        soldCount: 450,
        image: 'assets/images/CEEX5229.WEBP',
        meaning: 'Mẫu đơn đỏ Ruby nhập khẩu trực tiếp Hà Lan, tượng trưng cho tình yêu nồng nàn và quyền quý.',
        isFlashSale: false,
        stock: 10,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-27',
        vendorId: 'vnd-12',
        title: 'Bó Hoa Lan Mokara Đỏ & Thược Dược Cam Lửa',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 290000,
        oldPrice: 360000,
        rating: 4.8,
        soldCount: 580,
        image: 'assets/images/CESL5282.WEBP',
        meaning: 'Sắc đỏ cam bừng sáng từ cành lan Mokara và thược dược đỏ lửa mang đến may mắn và vượng khí.',
        isFlashSale: true,
        stock: 20,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-28',
        vendorId: 'vnd-06',
        title: 'Giỏ Hoa Hồng Trắng Tinh Khôi & Lan Hồ Điệp Mini',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 450000,
        oldPrice: 560000,
        rating: 5.0,
        soldCount: 490,
        image: 'assets/images/CHTQ7045.WEBP',
        meaning: 'Hoa hồng trắng Ohara ngát hương thơm phối cành lan hồ điệp mini trắng tuyết.',
        isFlashSale: false,
        stock: 12,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-29',
        vendorId: 'vnd-14',
        title: 'Bó Hoa Hướng Dương Mặt Trời & Đồng Tiền Vàng',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 155000,
        oldPrice: 195000,
        rating: 4.9,
        soldCount: 920,
        image: 'assets/images/CIXD2083.WEBP',
        meaning: 'Bó hoa tươi sáng ngập tràn năng lượng của hoa hướng dương và hoa đồng tiền vàng rực rỡ.',
        isFlashSale: true,
        stock: 25,
        rarity: 'common',
        inStock: true
    },
    {
        id: 'fl-30',
        vendorId: 'vnd-10',
        title: 'Bó Hoa Cầm Tay Cô Dâu Hồng Juliet & Ren Phấn Bridal',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 490000,
        oldPrice: 600000,
        rating: 5.0,
        soldCount: 430,
        image: 'assets/images/HABU2994.WEBP',
        meaning: 'Hoa hồng triệu đô Juliet kết hợp hoa trắng phủ ren và ruy băng thướt tha tôn vinh cô dâu ngày cưới.',
        isFlashSale: false,
        stock: 10,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-31',
        vendorId: 'vnd-03',
        title: 'Bó Hoa Lan Hồ Điệp Trắng Xanh & Ly Kép Rum Đen Quý Phái',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 680000,
        oldPrice: 820000,
        rating: 5.0,
        soldCount: 380,
        image: 'assets/images/KBDP2195.WEBP',
        meaning: 'Lan hồ điệp trắng tinh khôi phối cành lan xanh biển, hoa ly kép và hoa rum đen huyền bí.',
        isFlashSale: false,
        stock: 10,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-32',
        vendorId: 'vnd-15',
        title: 'Kệ Hoa Khai Trương Hoàng Gia Protea & Lan Hồ Điệp Rủ',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 850000,
        oldPrice: 1050000,
        rating: 5.0,
        soldCount: 320,
        image: 'assets/images/SAJB7100.WEBP',
        meaning: 'Kệ hoa khai trương vương giả với hoa Protea vua Nam Phi, lan hồ điệp trắng rủ thướt tha và lan vũ nữ đón tài lộc.',
        isFlashSale: false,
        stock: 6,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-33',
        vendorId: 'vnd-15',
        title: 'Bó Hoa Lan Hồ Điệp Trắng Chanel & Hồng Môn Trắng Tinh Khôi',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 590000,
        oldPrice: 720000,
        rating: 5.0,
        soldCount: 490,
        image: 'assets/images/TAII2159.WEBP',
        meaning: 'Lan hồ điệp trắng cao cấp kết hợp hồng môn trắng và lá môn cẩm thạch phong cách Chanel thanh lịch tột bậc.',
        isFlashSale: false,
        stock: 12,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-34',
        vendorId: 'vnd-15',
        title: 'Bó Hoa Hướng Dương Nắng Vàng & Lan Hồ Điệp Khai Trương',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 340000,
        oldPrice: 420000,
        rating: 5.0,
        soldCount: 1280,
        image: 'assets/images/UCHB7116.WEBP',
        meaning: 'Hoa hướng dương đại đóa rực rỡ phối hoa hồng cam Spirit và lan hồ điệp vàng mang nguồn năng lượng phát tài.',
        isFlashSale: true,
        stock: 32,
        rarity: 'imported_mid',
        inStock: true
    },
    {
        id: 'fl-35',
        vendorId: 'vnd-01',
        title: 'Bó Hoa Mẫu Đơn Kem Phấn & Tulip Trắng Viền Ngọc Trai Romantic',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 560000,
        oldPrice: 690000,
        rating: 5.0,
        soldCount: 860,
        image: 'assets/images/QAIE7805.WEBP',
        meaning: 'Mẫu đơn kem phấn phối tulip trắng bọc giấy hồng viền ngọc trai thủ công kèm túi quà sang trọng.',
        isFlashSale: true,
        stock: 15,
        rarity: 'premium_rare',
        inStock: true
    },
    {
        id: 'fl-36',
        vendorId: 'vnd-13',
        title: 'Bó Hoa Ốc Quế Ice Cream Cone Hồng Phấn & Mao Lương',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 145000,
        oldPrice: 185000,
        rating: 4.9,
        soldCount: 1450,
        image: 'assets/images/IMG_E1328.JPG',
        meaning: 'Thiết kế cây kem ốc quế cắm hoa hồng phấn và mao lương xinh xắn thắt nơ bướm ngọt ngào.',
        isFlashSale: true,
        stock: 40,
        rarity: 'common',
        inStock: true
    }
];

// =============================================================================
// 4. UNIFIED USER ACCOUNTS & REVIEWS SEED (REQUIREMENT 3)
// =============================================================================
const INITIAL_USERS = [
    {
        id: 'usr-buyer-01',
        name: 'Nguyễn Thanh Hằng',
        email: 'khachhang@gmail.com',
        password: '123456',
        phone: '0912345678',
        role: 'buyer',
        avatar: 'assets/images/flower_1.png'
    },
    {
        id: 'usr-seller-01',
        name: 'Nguyễn Minh Đức',
        email: 'mocflorist@hiuly.vn',
        password: '123456',
        phone: '0988776655',
        role: 'vendor',
        vendorId: 'vnd-01',
        avatar: 'assets/images/flower_2.png'
    },
    {
        id: 'usr-admin-01',
        name: 'Super Admin Sàn',
        email: 'admin@hiuly.vn',
        password: 'admin123',
        phone: '0909888999',
        role: 'admin',
        avatar: 'assets/images/flower_4.png'
    }
];

const SEED_PRODUCT_REVIEWS = {
    'fl-01': [
        {
            id: 'rev-01-1',
            author: 'Lê Thùy Dương (Hoàn Kiếm)',
            date: '26/10/2026',
            rating: 5,
            variant: 'Bó Lớn',
            comment: 'Bó hoa bên ngoài to và đẹp hơn cả ảnh chụp! Hoa hồng baby phấn rất thơm và tươi, giao đúng 45 phút tới Tràng Tiền. Shipper mang theo túi xách cẩn thận không bị dập cánh nào.',
            photos: ['assets/images/flower_1.png', 'assets/images/flower_3.png']
        },
        {
            id: 'rev-01-2',
            author: 'Nguyễn Minh Tuấn (Hai Bà Trưng)',
            date: '24/10/2026',
            rating: 5,
            variant: 'Tiêu chuẩn',
            comment: 'Mua tặng sinh nhật bạn gái, bạn gái thích mê luôn. Thiệp viết tay nắn nót rất có tâm. Giá hơn 180k mà chất lượng như tiệm 500k phố cổ.',
            photos: ['assets/images/flower_2.png']
        },
        {
            id: 'rev-01-3',
            author: 'Trần Bảo Ngọc (Cầu Giấy)',
            date: '21/10/2026',
            rating: 5,
            variant: 'Khổng Lồ',
            comment: 'Bó khổng lồ siêu hoành tráng, chụp ảnh sống ảo hết nước chấm! Đã mua 3 lần tại Mộc Florist trên sàn HIULY, lần nào cũng ưng ý.',
            photos: []
        }
    ],
    'fl-02': [
        {
            id: 'rev-02-1',
            author: 'Phạm Hải Yến (Ba Đình)',
            date: '25/10/2026',
            rating: 5,
            variant: 'Bó Lớn',
            comment: 'Tone màu xanh pastel độc lạ hiếm thấy ở tiệm hoa khác. Hoa cắm form đứng sang trọng, cánh dày cộp.',
            photos: ['assets/images/flower_4.png']
        }
    ]
};

// Default generic reviews generator for products without specific seeded ones
function getDefaultReviewsForProduct(product) {
    return [
        {
            id: 'rev-gen-1',
            author: 'Hoàng Mai Hương (Hà Nội)',
            date: '25/10/2026',
            rating: 5,
            variant: 'Tiêu chuẩn',
            comment: 'Hoa tươi rói, cắm rất đều tay và phối màu hài hòa. Shop gửi ảnh hoa chụp tại xưởng trước khi giao, rất an tâm.',
            photos: ['assets/images/flower_1.png']
        },
        {
            id: 'rev-gen-2',
            author: 'Đặng Tuấn Kiệt (Hà Đông)',
            date: '23/10/2026',
            rating: product.rating >= 4.9 ? 5 : 4,
            variant: 'Bó Lớn',
            comment: 'Giao hỏa tốc đúng giờ hẹn, bao bì giấy gói Hàn Quốc dày dặn và sang. Sẽ tiếp tục ủng hộ tiệm.',
            photos: []
        }
    ];
}

// =============================================================================
// 5. APPLICATION STATE
// =============================================================================
let marketplaceProducts = (() => {
    try {
        const saved = JSON.parse(localStorage.getItem('hiuly_products'));
        if (saved && Array.isArray(saved) && saved.length > 0) {
            const baseMap = new Map(ALL_36_PRODUCTS.map(p => [p.id, p]));
            return ALL_36_PRODUCTS.map(baseP => {
                const found = saved.find(s => s.id === baseP.id);
                if (!found) return baseP;
                return {
                    ...baseP,
                    stock: found.stock !== undefined ? found.stock : baseP.stock,
                    inStock: found.inStock !== undefined ? found.inStock : baseP.inStock,
                    price: Math.max(100000, Number(found.price) || baseP.price)
                };
            }).concat(saved.filter(s => !baseMap.has(s.id)));
        }
    } catch (e) {
        console.warn('Syncing marketplaceProducts', e);
    }
    return ALL_36_PRODUCTS;
})();
let users = JSON.parse(localStorage.getItem('hiuly_users')) || INITIAL_USERS;
let currentUser = JSON.parse(localStorage.getItem('hiuly_current_user')) || null;
let cart = JSON.parse(localStorage.getItem('hiuly_cart')) || [];
let subOrders = JSON.parse(localStorage.getItem('hiuly_sub_orders')) || [
    {
        id: 'HL-SUB-1001-S1',
        parentId: 'HL-ORD-1001',
        vendorId: 'vnd-01',
        shopName: 'Mộc Florist',
        customerName: 'Nguyễn Thanh Hằng',
        phone: '0912345678',
        address: 'Số 42 Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
        deliveryDate: '2026-10-30',
        deliveryTime: '08:00 - 10:00',
        cardMsg: 'Chúc mừng sinh nhật em gái yêu quý! ❤️',
        items: [{ title: 'Bó Hoa Hồng Baby Phấn Khổng Lồ Sweet Romance', price: 185000, qty: 1 }],
        subtotal: 185000,
        commissionFee: 14800,
        vendorNet: 170200,
        status: 'wc-crafting-flowers',
        statusText: '🌸 Đang cắm hoa',
        createdAt: '2026-10-28 09:30'
    }
];

let productReviews = JSON.parse(localStorage.getItem('hiuly_reviews')) || SEED_PRODUCT_REVIEWS;

// SPA ROUTING & NAVIGATION STATE (REQUIREMENT 4)
let currentView = 'home'; // 'home', 'storefront', 'product'
let currentStorefrontVendorId = 'vnd-01';
let currentPdpProductId = 'fl-01';
let currentPdpSelectedSize = 'standard';
let currentFromVendorId = null;
let currentFormReviewStar = 5;

// GPS & RADIUS STATE (REQUIREMENT 1)
let userGpsCoords = null; // { lat, lng }
let activeDistrictKey = 'hoankiem';
let activeRadiusLimit = 'all'; // 'all', 5, 15, 40, 80
let activeCategory = 'all';
let platformVoucher = null;
let shopVouchers = {};
let currentChatVendor = null;

// SHOW TOAST NOTIFICATION
function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `✨ ${message}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
}

function saveState() {
    localStorage.setItem('hiuly_products', JSON.stringify(marketplaceProducts));
    localStorage.setItem('hiuly_users', JSON.stringify(users));
    localStorage.setItem('hiuly_current_user', JSON.stringify(currentUser));
    localStorage.setItem('hiuly_cart', JSON.stringify(cart));
    localStorage.setItem('hiuly_sub_orders', JSON.stringify(subOrders));
    localStorage.setItem('hiuly_reviews', JSON.stringify(productReviews));
}

// =============================================================================
// 6. GPS LOCATION & DISTANCE MATRIX CALCULATION (REQUIREMENT 1)
// =============================================================================
function requestUserGPS() {
    const btn = document.getElementById('btn-request-gps');
    if (!navigator.geolocation) {
        openGpsModal();
        return;
    }

    if (btn) btn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Đang định vị GPS...';
    if (window.lucide) lucide.createIcons();

    navigator.geolocation.getCurrentPosition(
        (position) => {
            const { latitude, longitude } = position.coords;
            userGpsCoords = { lat: latitude, lng: longitude };

            // Find closest Hanoi region key
            let nearestKey = 'hoankiem';
            let minDistance = 999999;
            for (const key in HANOI_REGIONS) {
                const reg = HANOI_REGIONS[key];
                const d = calculateHaversineDistance(latitude, longitude, reg.lat, reg.lng);
                if (d < minDistance) {
                    minDistance = d;
                    nearestKey = key;
                }
            }
            activeDistrictKey = nearestKey;
            const distSelect = document.getElementById('user-location-district');
            if (distSelect) distSelect.value = nearestKey;

            const badge = document.getElementById('gps-status-badge');
            const badgeText = document.getElementById('gps-status-text');
            if (badge && badgeText) {
                badgeText.innerText = `GPS: ${latitude.toFixed(3)}°N, ${longitude.toFixed(3)}°E`;
                badge.classList.remove('hidden');
            }
            if (btn) btn.innerHTML = '<i data-lucide="check"></i> Đã có vị trí GPS';
            if (window.lucide) lucide.createIcons();

            renderProducts();
            showToast(`🎯 Đã định vị GPS thành công: (${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E) - Khoảng cách tới 15 tiệm hoa đã được cập nhật!`);
        },
        (err) => {
            console.warn('GPS browser error:', err);
            if (btn) btn.innerHTML = '<i data-lucide="crosshair"></i> Lấy vị trí hiện tại của tôi';
            if (window.lucide) lucide.createIcons();
            openGpsModal();
        },
        { timeout: 7000, enableHighAccuracy: true }
    );
}

function openGpsModal() {
    const modal = document.getElementById('gps-permission-modal');
    if (modal) modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

function simulateOrRetryGPS(lat, lng, label) {
    userGpsCoords = { lat, lng };
    const badge = document.getElementById('gps-status-badge');
    const badgeText = document.getElementById('gps-status-text');
    if (badge && badgeText) {
        badgeText.innerText = `GPS: ${lat.toFixed(3)}°N, ${lng.toFixed(3)}°E`;
        badge.classList.remove('hidden');
    }
    const btn = document.getElementById('btn-request-gps');
    if (btn) btn.innerHTML = '<i data-lucide="check"></i> Đã có vị trí GPS';
    closeModal('gps-permission-modal');
    renderProducts();
    showToast(`Đã nhận diện tọa độ: ${label}`);
    if (window.lucide) lucide.createIcons();
}

function handleLocationDistrictChange(districtKey) {
    activeDistrictKey = districtKey;
    userGpsCoords = null; // Revert to district coords
    const badge = document.getElementById('gps-status-badge');
    if (badge) badge.classList.add('hidden');
    const btn = document.getElementById('btn-request-gps');
    if (btn) btn.innerHTML = '<i data-lucide="crosshair"></i> Lấy vị trí hiện tại của tôi';

    renderProducts();
    const regionName = HANOI_REGIONS[districtKey].name;
    document.getElementById('current-location-text').innerText = regionName;
    showToast(`Đã định vị khu vực giao hoa: ${regionName}`);
    if (window.lucide) lucide.createIcons();
}

function filterByRadius(radius, btn) {
    activeRadiusLimit = radius;
    document.querySelectorAll('.geo-pill-btn').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
    renderProducts();
}

function getProductWithVendorAndDistance(product) {
    const v = VENDORS.find(vnd => vnd.id === product.vendorId) || VENDORS[0];
    const customerCoord = userGpsCoords || HANOI_REGIONS[activeDistrictKey] || HANOI_REGIONS['hoankiem'];
    const distanceKm = calculateHaversineDistance(customerCoord.lat, customerCoord.lng, v.lat, v.lng);
    const estimate = getDeliverySpeedEstimate(distanceKm);

    return {
        ...product,
        vendor: v,
        distanceKm,
        deliveryEstimate: estimate
    };
}

// =============================================================================
// 7. SMART PRICING CALCULATION (REQUIREMENT 5: PRICES > 100K & SIZE MULTIPLIER)
// =============================================================================
function calculateFlowerPrice(basePrice, rarity, size = 'standard') {
    let sizeSurcharge = 0;
    if (size === 'large') sizeSurcharge = 150000;
    if (size === 'giant') sizeSurcharge = 350000;
    return basePrice + sizeSurcharge;
}

function selectFlowerSize(size) {
    currentPdpSelectedSize = size;
    document.querySelectorAll('.size-pill').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.size === size);
    });

    const p = marketplaceProducts.find(prod => prod.id === currentPdpProductId);
    if (!p) return;

    const currentPrice = calculateFlowerPrice(p.price, p.rarity, size);
    const oldPrice = p.oldPrice ? calculateFlowerPrice(p.oldPrice, p.rarity, size) : Math.round(currentPrice * 1.25);
    const savePercent = Math.round(((oldPrice - currentPrice) / oldPrice) * 100);

    const priceEl = document.getElementById('pdp-product-price');
    const oldPriceEl = document.getElementById('pdp-product-old-price');
    const saveTag = document.getElementById('pdp-save-tag');

    if (priceEl) priceEl.innerText = formatCurrency(currentPrice);
    if (oldPriceEl) oldPriceEl.innerText = formatCurrency(oldPrice);
    if (saveTag) saveTag.innerText = `Tiết Kiệm ${savePercent}%`;
}

// =============================================================================
// 8. SPA ROUTING ENGINE (REQUIREMENT 4: ELIMINATING POPUP 'X' BUTTON)
// =============================================================================
function navigateTo(viewName, params = {}, pushState = true) {
    currentView = viewName;

    const viewHome = document.getElementById('view-home');
    const viewStorefront = document.getElementById('view-storefront');
    const viewPdp = document.getElementById('view-product-detail');

    if (viewHome) viewHome.classList.toggle('hidden', viewName !== 'home');
    if (viewStorefront) viewStorefront.classList.toggle('hidden', viewName !== 'storefront');
    if (viewPdp) viewPdp.classList.toggle('hidden', viewName !== 'product');

    if (viewName === 'home') {
        document.title = 'HIULY - Sàn Thương Mại Điện Tử Hoa Tươi Hà Nội & Vùng Lân Cận (<80km)';
        if (pushState) history.pushState({ view: 'home' }, '', window.location.pathname);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewName === 'storefront') {
        const vId = params.vendorId || currentStorefrontVendorId || 'vnd-01';
        currentStorefrontVendorId = vId;
        renderStorefrontView(vId);
        const v = VENDORS.find(vnd => vnd.id === vId) || VENDORS[0];
        document.title = `${v.shopName} - Tiệm Hoa Đối Tác HIULY`;
        if (pushState) history.pushState({ view: 'storefront', vendorId: vId }, '', `#/shop/${vId}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (viewName === 'product') {
        const pId = params.productId || currentPdpProductId || 'fl-01';
        currentPdpProductId = pId;
        if (params.fromVendor) currentFromVendorId = params.fromVendor;
        renderProductDetailView(pId);
        const p = marketplaceProducts.find(prod => prod.id === pId) || marketplaceProducts[0];
        document.title = `${p.title} - HIULY Flower Marketplace`;
        if (pushState) history.pushState({ view: 'product', productId: pId, fromVendor: currentFromVendorId }, '', `#/product/${pId}`);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    if (window.lucide) lucide.createIcons();
}

function navigateBack() {
    if (currentFromVendorId) {
        const vId = currentFromVendorId;
        currentFromVendorId = null;
        navigateTo('storefront', { vendorId: vId }, true);
    } else {
        navigateTo('home', {}, true);
    }
}

function navigateToStorefrontFromBreadcrumb() {
    if (currentFromVendorId) {
        navigateTo('storefront', { vendorId: currentFromVendorId }, true);
    } else {
        const p = marketplaceProducts.find(prod => prod.id === currentPdpProductId);
        if (p) navigateTo('storefront', { vendorId: p.vendorId }, true);
        else navigateTo('home', {}, true);
    }
}

window.addEventListener('popstate', (e) => {
    if (e.state && e.state.view) {
        navigateTo(e.state.view, e.state, false);
    } else {
        navigateTo('home', {}, false);
    }
});

// Render Storefront Page (Full SPA view, NO MODAL POPUP, NO 'X' BUTTON)
function renderStorefrontView(vendorId) {
    const v = VENDORS.find(vnd => vnd.id === vendorId) || VENDORS[0];
    const customerCoord = userGpsCoords || HANOI_REGIONS[activeDistrictKey] || HANOI_REGIONS['hoankiem'];
    const distanceKm = calculateHaversineDistance(customerCoord.lat, customerCoord.lng, v.lat, v.lng);
    const estimate = getDeliverySpeedEstimate(distanceKm);

    document.getElementById('sf-breadcrumb-name').innerText = v.shopName;
    const sfBanner = document.getElementById('sf-banner');
    if (sfBanner) {
        sfBanner.src = v.banner;
        sfBanner.onerror = function() { this.src = 'assets/images/QAIE7805.WEBP'; };
    }
    const sfAvatar = document.getElementById('sf-avatar');
    if (sfAvatar) {
        sfAvatar.src = v.avatar;
        sfAvatar.onerror = function() { this.src = 'assets/images/flower_1.png'; };
    }
    document.getElementById('sf-title').innerText = v.shopName;
    document.getElementById('sf-badge').innerText = v.badgeText;
    document.getElementById('sf-badge').className = v.badge === 'mall' ? 'badge-mall' : 'badge-favorite';
    document.getElementById('sf-bio').innerText = v.bio;
    document.getElementById('sf-address').innerText = `📍 ${v.address}`;
    document.getElementById('sf-distance-pill').innerText = `📍 Cách bạn ${distanceKm}km • ${estimate.badge}`;
    document.getElementById('sf-rating').innerText = `${v.rating} ★ (${Math.round(v.soldCount / 7)}+ đánh giá)`;
    document.getElementById('sf-sold').innerText = `${(v.soldCount / 1000).toFixed(1)}k+ bó hoa`;
    document.getElementById('sf-chat-rate').innerText = `${v.chatResponseRate}% (trong 5 phút)`;

    document.getElementById('sf-btn-chat').onclick = () => {
        handleChatClick(v.id);
    };

    const sfProductsContainer = document.getElementById('sf-products-container');
    const storeProducts = marketplaceProducts.filter(p => p.vendorId === v.id && p.inStock !== false);
    document.getElementById('sf-product-count').innerText = storeProducts.length;

    if (storeProducts.length === 0) {
        sfProductsContainer.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding:36px; color:#64748b;">
                <p style="font-size:36px;">🌸</p>
                <p>Tiệm đang tạm ngưng cập nhật mẫu hoa mới. Quý khách vui lòng quay lại sau!</p>
            </div>
        `;
    } else {
        sfProductsContainer.innerHTML = storeProducts.map(p => `
            <div class="product-card" style="border:1px solid #e2e8f0;">
                <div class="product-img-wrapper" style="height:170px;" onclick="navigateTo('product', { productId: '${p.id}', fromVendor: '${v.id}' })">
                    <img src="${p.image}" alt="${p.title}" loading="lazy" onerror="this.onerror=null; this.src='assets/images/flower_1.png';">
                    ${p.isFlashSale ? '<span class="sale-badge">⚡ FLASH SALE</span>' : ''}
                </div>
                <div class="product-info" style="padding:12px;">
                    <span class="product-cat">${p.categoryName}</span>
                    <h3 class="product-title" style="font-size:13px; height:36px;" onclick="navigateTo('product', { productId: '${p.id}', fromVendor: '${v.id}' })">${p.title}</h3>
                    <div class="product-meta">
                        <span class="stars">★ ${p.rating}</span>
                        <span>• Đã bán ${p.soldCount > 1000 ? (p.soldCount/1000).toFixed(1) + 'k' : p.soldCount}</span>
                    </div>
                    <div class="price-row" style="margin:6px 0;">
                        <span class="current-price" style="font-size:15px;">${formatCurrency(p.price)}</span>
                        ${p.oldPrice ? `<span class="old-price" style="font-size:12px;">${formatCurrency(p.oldPrice)}</span>` : ''}
                    </div>
                    <button class="btn-primary" style="font-size:12px; padding:6px; width:100%;" onclick="handleAddToCartClick('${p.id}')">🛒 Thêm Giỏ</button>
                </div>
            </div>
        `).join('');
    }

    if (window.lucide) lucide.createIcons();
}

// Render Product Detail Page (Full SPA view, NO MODAL POPUP, NO 'X' BUTTON)
function renderProductDetailView(productId) {
    const p = marketplaceProducts.find(prod => prod.id === productId) || marketplaceProducts[0];
    const enriched = getProductWithVendorAndDistance(p);

    currentPdpProductId = enriched.id;
    currentPdpSelectedSize = 'standard';

    document.getElementById('pdp-breadcrumb-shop-link').innerText = enriched.vendor.shopName;
    document.getElementById('pdp-breadcrumb-title').innerText = enriched.title;

    const backBtn = document.getElementById('pdp-back-btn');
    if (backBtn) {
        if (currentFromVendorId) {
            backBtn.innerHTML = `<i data-lucide="arrow-left"></i> Quay lại ${enriched.vendor.shopName}`;
        } else {
            backBtn.innerHTML = `<i data-lucide="arrow-left"></i> Quay lại Trang Chủ`;
        }
    }

    const pdpImg = document.getElementById('pdp-product-img');
    if (pdpImg) {
        pdpImg.src = enriched.image;
        pdpImg.onerror = function() { this.src = 'assets/images/flower_1.png'; };
    }
    document.getElementById('pdp-product-category').innerText = enriched.categoryName;
    document.getElementById('pdp-product-title').innerText = enriched.title;

    // Rarity Badge
    const rarityBadge = document.getElementById('pdp-rarity-badge');
    if (rarityBadge) {
        if (enriched.rarity === 'common') {
            rarityBadge.innerText = '🌸 Hoa Phổ Thông';
            rarityBadge.style.background = '#f1f5f9';
            rarityBadge.style.color = '#334155';
        } else if (enriched.rarity === 'imported_mid') {
            rarityBadge.innerText = '🌹 Hoa Nhập Khẩu';
            rarityBadge.style.background = '#fee2e2';
            rarityBadge.style.color = '#991b1b';
        } else {
            rarityBadge.innerText = '👑 Hoa Cao Cấp Quý Hiếm';
            rarityBadge.style.background = '#fef3c7';
            rarityBadge.style.color = '#92400e';
        }
    }

    document.getElementById('pdp-stars-top').innerText = `★ ${enriched.rating}`;
    document.getElementById('pdp-sold-count').innerText = `Đã bán ${enriched.soldCount > 1000 ? (enriched.soldCount/1000).toFixed(1) + 'k' : enriched.soldCount}`;
    document.getElementById('pdp-product-desc').innerText = enriched.meaning;

    // Florist strip
    const pdpShopAvatar = document.getElementById('pdp-shop-avatar');
    if (pdpShopAvatar) {
        pdpShopAvatar.src = enriched.vendor.avatar;
        pdpShopAvatar.onerror = function() { this.src = 'assets/images/flower_1.png'; };
    }
    document.getElementById('pdp-shop-name').innerText = enriched.vendor.shopName;
    document.getElementById('pdp-shop-badge').innerText = enriched.vendor.badgeText;
    document.getElementById('pdp-shop-badge').className = enriched.vendor.badge === 'mall' ? 'badge-mall' : 'badge-favorite';
    document.getElementById('pdp-shop-distance').innerText = `📍 Cách bạn ${enriched.distanceKm}km • ${enriched.deliveryEstimate.badge} (${enriched.deliveryEstimate.time})`;

    document.getElementById('pdp-btn-visit-shop').onclick = () => {
        navigateTo('storefront', { vendorId: enriched.vendor.id });
    };

    // Reset size buttons
    selectFlowerSize('standard');

    // Reset qty
    const qtyInput = document.getElementById('pdp-qty-input');
    if (qtyInput) qtyInput.value = 1;

    // Render Reviews Section (Requirement 3)
    renderProductReviews(enriched.id);

    if (window.lucide) lucide.createIcons();
}

function changePdpQty(delta) {
    const input = document.getElementById('pdp-qty-input');
    if (!input) return;
    let val = parseInt(input.value) || 1;
    val = Math.max(1, val + delta);
    input.value = val;
}

function handlePdpAddToCart() {
    if (!requireAuth()) return;
    const qty = parseInt(document.getElementById('pdp-qty-input').value) || 1;
    const msg = document.getElementById('pdp-card-text').value;
    addToCart(currentPdpProductId, qty, msg, currentPdpSelectedSize);
}

function handlePdpBuyNow() {
    if (!requireAuth()) return;
    handlePdpAddToCart();
    openCheckoutModal();
}

// =============================================================================
// 9. REVIEWS & RATINGS SYSTEM (REQUIREMENT 3: DETAILED REVIEWS & ADD REVIEW)
// =============================================================================
function renderProductReviews(productId) {
    const reviews = productReviews[productId] || getDefaultReviewsForProduct(marketplaceProducts.find(p => p.id === productId) || {});
    
    // Calculate average rating
    const totalReviews = reviews.length;
    const avgScore = (reviews.reduce((sum, r) => sum + r.rating, 0) / (totalReviews || 1)).toFixed(1);

    const avgScoreEl = document.getElementById('rev-average-score');
    const totalCountEl = document.getElementById('rev-total-count');
    const reviewTopAnchor = document.getElementById('pdp-review-count-top');

    if (avgScoreEl) avgScoreEl.innerText = avgScore;
    if (totalCountEl) totalCountEl.innerText = totalReviews;
    if (reviewTopAnchor) reviewTopAnchor.innerText = `${totalReviews} Đánh Giá`;

    const container = document.getElementById('pdp-reviews-list');
    if (!container) return;

    if (reviews.length === 0) {
        container.innerHTML = '<p style="color:#64748b; font-size:13px; text-align:center; padding:16px;">Chưa có bình luận nào cho bó hoa này. Hãy là người đầu tiên đánh giá!</p>';
        return;
    }

    container.innerHTML = reviews.map(r => `
        <div class="review-item-card">
            <div class="reviewer-header">
                <div class="reviewer-meta">
                    <img src="${r.photos && r.photos.length > 0 ? r.photos[0] : 'assets/images/flower_1.png'}" onerror="this.onerror=null; this.src='assets/images/flower_1.png';" class="reviewer-avatar" alt="Avatar">
                    <div>
                        <div style="display:flex; align-items:center;">
                            <span class="reviewer-name">${r.author}</span>
                            <span class="verified-buyer-badge"><i data-lucide="check"></i> Đã mua tại tiệm</span>
                        </div>
                        <div class="review-stars-row">
                            ${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}
                        </div>
                    </div>
                </div>
                <span class="review-date">${r.date}</span>
            </div>

            ${r.variant ? `<div class="review-variant-tag">Phân loại: ${r.variant} • Đặt hoa hỏa tốc</div>` : ''}

            <p class="review-comment-body">${r.comment}</p>

            ${r.photos && r.photos.length > 0 ? `
                <div class="review-photos-grid">
                    ${r.photos.map(photo => `
                        <img src="${photo}" onerror="this.onerror=null; this.src='assets/images/flower_1.png';" class="review-photo-thumb" alt="Ảnh khách chụp" onclick="window.open('${photo}', '_blank')">
                    `).join('')}
                </div>
            ` : ''}
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

function setFormStar(rating) {
    currentFormReviewStar = rating;
    const items = document.querySelectorAll('.star-picker-item');
    items.forEach(item => {
        const itemRating = parseInt(item.dataset.rating);
        item.classList.toggle('active', itemRating <= rating);
    });

    const label = document.getElementById('rev-star-label');
    if (label) {
        if (rating === 5) label.innerText = '5/5 Sao - Cực kỳ hài lòng';
        else if (rating === 4) label.innerText = '4/5 Sao - Rất hài lòng';
        else if (rating === 3) label.innerText = '3/5 Sao - Bình thường';
        else if (rating === 2) label.innerText = '2/5 Sao - Chưa hài lòng';
        else label.innerText = '1/5 Sao - Không hài lòng';
    }
}

function scrollToReviewForm() {
    const el = document.getElementById('pdp-add-review-form-box');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function handleFormReviewSubmit(e) {
    e.preventDefault();
    if (!requireAuth()) return;

    const name = document.getElementById('rev-form-name').value.trim();
    const variant = document.getElementById('rev-form-variant').value;
    const content = document.getElementById('rev-form-content').value.trim();
    const photoPreset = document.getElementById('rev-form-photo-preset').value;

    if (!name || !content) {
        alert('Vui lòng nhập họ tên và nhận xét chi tiết!');
        return;
    }

    const newRev = {
        id: 'rev-' + Date.now(),
        author: name + ' (Đã xác minh)',
        date: new Date().toLocaleDateString('vi-VN'),
        rating: currentFormReviewStar,
        variant: variant,
        comment: content,
        photos: photoPreset ? [photoPreset] : []
    };

    if (!productReviews[currentPdpProductId]) {
        productReviews[currentPdpProductId] = getDefaultReviewsForProduct(marketplaceProducts.find(p => p.id === currentPdpProductId) || {});
    }

    productReviews[currentPdpProductId].unshift(newRev);
    saveState();

    // Re-render reviews
    renderProductReviews(currentPdpProductId);
    showToast('🎉 Cảm ơn bạn! Đánh giá đã được gửi thành công.');

    // Clear form
    document.getElementById('rev-form-content').value = '';
}

// =============================================================================
// 10. SELLER CENTER PRODUCT MANAGEMENT (REQUIREMENT 2: CRUD & STATUS & REALTIME STOCK)
// =============================================================================
function handleTopSellerCentreClick() {
    if (!currentUser) {
        openAuthModal('login');
        showToast('Vui lòng đăng nhập để truy cập Kênh Người Bán!');
        return;
    }
    if (currentUser.role === 'vendor') {
        openSellerCenter();
    } else {
        openVendorRegistrationModal();
    }
}

function openSellerCenter() {
    const modal = document.getElementById('seller-center-modal');
    if (modal) {
        switchSellerCenterTab('products');
        renderSellerCenterView();
        modal.classList.remove('hidden');
    }
}

function switchSellerCenterTab(tabName) {
    document.getElementById('btn-sc-tab-products').classList.toggle('active', tabName === 'products');
    document.getElementById('btn-sc-tab-orders').classList.toggle('active', tabName === 'orders');
    document.getElementById('btn-sc-tab-wallet').classList.toggle('active', tabName === 'wallet');

    document.getElementById('sc-pane-products').classList.toggle('hidden', tabName !== 'products');
    document.getElementById('sc-pane-orders').classList.toggle('hidden', tabName !== 'orders');
    document.getElementById('sc-pane-wallet').classList.toggle('hidden', tabName !== 'wallet');
}

function renderSellerCenterView() {
    const vId = currentUser?.vendorId || 'vnd-01';
    const v = VENDORS.find(vnd => vnd.id === vId) || VENDORS[0];

    document.getElementById('sc-shop-name').innerText = v.shopName;
    document.getElementById('sc-shop-address').innerText = `📍 ${v.address}`;
    document.getElementById('sc-wallet-balance').innerText = formatCurrency(v.walletBalance);
    document.getElementById('sc-wallet-pending').innerText = formatCurrency(v.walletPending);

    // Render Tab 1: Florist Products CRUD Table (Requirement 2)
    const storeProducts = marketplaceProducts.filter(p => p.vendorId === v.id);
    document.getElementById('sc-prod-badge-count').innerText = storeProducts.length;
    const countBadge = document.getElementById('sc-products-count-badge');
    if (countBadge) countBadge.innerText = `Tổng số: ${storeProducts.length} bó hoa trong gian hàng của tiệm`;

    const prodTbody = document.getElementById('sc-products-tbody');
    if (prodTbody) {
        if (storeProducts.length === 0) {
            prodTbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:24px; color:#64748b;">Chưa có sản phẩm nào. Bấm "+ Thêm Bó Hoa Mới" để bắt đầu bán hoa!</td></tr>';
        } else {
            prodTbody.innerHTML = storeProducts.map(p => `
                <tr>
                    <td>
                        <img src="${p.image}" onerror="this.onerror=null; this.src='assets/images/flower_1.png';" style="width:50px; height:50px; border-radius:8px; object-fit:cover; border:1px solid #cbd5e1;">
                    </td>
                    <td>
                        <strong>${p.title}</strong>
                        <div style="font-size:11px; color:#64748b;">${p.categoryName}</div>
                    </td>
                    <td>
                        <div style="font-weight:700; color:#e11d48;">${formatCurrency(p.price)}</div>
                        <span class="rarity-badge" style="font-size:10px;">${p.rarity === 'common' ? 'Thông thường' : (p.rarity === 'imported_mid' ? 'Nhập khẩu' : 'Cao cấp')}</span>
                    </td>
                    <td>
                        <div style="display:flex; align-items:center; gap:4px;">
                            <input type="number" min="0" value="${p.stock}" id="stock-input-${p.id}" style="width:65px; padding:4px 6px; border:1px solid #cbd5e1; border-radius:6px; font-weight:700; text-align:center;" onchange="updateProductStock('${p.id}', this.value)">
                            <button class="btn-primary" style="padding:4px 8px; font-size:11px;" onclick="updateProductStock('${p.id}', document.getElementById('stock-input-${p.id}').value)">Lưu</button>
                        </div>
                    </td>
                    <td>
                        <label class="switch">
                            <input type="checkbox" ${p.inStock !== false ? 'checked' : ''} onchange="toggleProductStatus('${p.id}', this.checked)">
                            <span class="slider round"></span>
                        </label>
                        <span style="font-size:11px; font-weight:700; display:block; margin-top:2px; color:${p.inStock !== false ? '#15803d' : '#94a3b8'};">
                            ${p.inStock !== false ? '● Đang bán' : '○ Tạm ngưng'}
                        </span>
                    </td>
                    <td>
                        <button type="button" class="btn-edit-sm" onclick="openProductCrudModal('edit', '${p.id}')">✏️ Sửa</button>
                        <button type="button" class="btn-delete-sm" onclick="handleDeleteProduct('${p.id}')">🗑️ Xóa</button>
                    </td>
                </tr>
            `).join('');
        }
    }

    // Render Tab 2: Orders
    const shopOrders = subOrders.filter(o => o.vendorId === v.id);
    document.getElementById('sc-orders-badge-count').innerText = shopOrders.length;
    const ordersTbody = document.getElementById('sc-orders-tbody');
    if (ordersTbody) {
        if (shopOrders.length === 0) {
            ordersTbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding:24px; color:#64748b;">Chưa có đơn cắm hoa nào.</td></tr>';
        } else {
            ordersTbody.innerHTML = shopOrders.map(o => `
                <tr>
                    <td><strong>${o.id}</strong></td>
                    <td>${o.customerName}<br><small style="color:#64748b;">${o.phone}</small></td>
                    <td>${o.deliveryDate} (${o.deliveryTime})</td>
                    <td><em style="color:#be185d;">"${o.cardMsg || 'Không thiệp'}"</em></td>
                    <td><strong style="color:#15803d;">${formatCurrency(o.vendorNet)}</strong></td>
                    <td>
                        <select onchange="updateSubOrderStatus('${o.id}', this.value)" style="padding:4px 8px; border-radius:6px; font-size:12px;">
                            <option value="wc-crafting-flowers" ${o.status==='wc-crafting-flowers'?'selected':''}>🌸 Đang cắm hoa</option>
                            <option value="wc-packed-flowers" ${o.status==='wc-packed-flowers'?'selected':''}>📦 Đã đóng gói</option>
                            <option value="wc-delivering-flowers" ${o.status==='wc-delivering-flowers'?'selected':''}>🛵 Đang giao hỏa tốc</option>
                            <option value="wc-completed" ${o.status==='wc-completed'?'selected':''}>✅ Giao thành công</option>
                        </select>
                    </td>
                </tr>
            `).join('');
        }
    }
}

function updateProductStock(productId, newQty) {
    const p = marketplaceProducts.find(prod => prod.id === productId);
    if (!p) return;
    p.stock = Math.max(0, parseInt(newQty) || 0);
    saveState();
    renderSellerCenterView();
    renderProducts();
    showToast(`Đã cập nhật tồn kho cho "${p.title}": còn ${p.stock} bó.`);
}

function toggleProductStatus(productId, isChecked) {
    const p = marketplaceProducts.find(prod => prod.id === productId);
    if (!p) return;
    p.inStock = isChecked;
    saveState();
    renderSellerCenterView();
    renderProducts();
    showToast(`Đã ${isChecked ? 'bật kinh doanh' : 'tạm ngưng kinh doanh'} cho "${p.title}".`);
}

function handleDeleteProduct(productId) {
    const p = marketplaceProducts.find(prod => prod.id === productId);
    if (!p) return;
    if (confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${p.title}" khỏi gian hàng của bạn không?`)) {
        marketplaceProducts = marketplaceProducts.filter(prod => prod.id !== productId);
        saveState();
        renderSellerCenterView();
        renderProducts();
        showToast(`Đã xóa sản phẩm "${p.title}".`);
    }
}

function openProductCrudModal(mode, productId = null) {
    const modal = document.getElementById('product-crud-modal');
    if (!modal) return;

    const titleEl = document.getElementById('crud-modal-title');
    const idInput = document.getElementById('crud-prod-id');
    const titleInput = document.getElementById('crud-prod-title');
    const catSelect = document.getElementById('crud-prod-category');
    const raritySelect = document.getElementById('crud-prod-rarity');
    const priceInput = document.getElementById('crud-prod-price');
    const oldPriceInput = document.getElementById('crud-prod-old-price');
    const imgInput = document.getElementById('crud-prod-image');
    const previewImg = document.getElementById('crud-img-preview');
    const meaningInput = document.getElementById('crud-prod-meaning');
    const stockInput = document.getElementById('crud-prod-stock');
    const statusCheckbox = document.getElementById('crud-prod-status');

    if (mode === 'create') {
        titleEl.innerText = '➕ Thêm Bó Hoa Mới Vào Tiệm';
        idInput.value = '';
        titleInput.value = '';
        catSelect.value = 'sinh-nhat';
        raritySelect.value = 'common';
        priceInput.value = '185000';
        oldPriceInput.value = '230000';
        imgInput.value = 'assets/images/QAIE7805.WEBP';
        previewImg.src = 'assets/images/QAIE7805.WEBP';
        meaningInput.value = 'Bó hoa tươi nghệ thuật phối màu trang nhã, biểu trưng cho sự chân thành và may mắn.';
        stockInput.value = '20';
        statusCheckbox.checked = true;
    } else {
        const p = marketplaceProducts.find(prod => prod.id === productId);
        if (!p) return;
        titleEl.innerText = `✏️ Chỉnh Sửa Bó Hoa: ${p.title}`;
        idInput.value = p.id;
        titleInput.value = p.title;
        catSelect.value = p.category;
        raritySelect.value = p.rarity || 'common';
        priceInput.value = p.price;
        oldPriceInput.value = p.oldPrice || Math.round(p.price * 1.25);
        imgInput.value = p.image;
        previewImg.src = p.image;
        meaningInput.value = p.meaning;
        stockInput.value = p.stock || 20;
        statusCheckbox.checked = p.inStock !== false;
    }

    modal.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

function handleCrudRarityChange(rarity) {
    const priceInput = document.getElementById('crud-prod-price');
    const oldPriceInput = document.getElementById('crud-prod-old-price');
    if (rarity === 'common') {
        priceInput.value = '185000';
        oldPriceInput.value = '230000';
    } else if (rarity === 'imported_mid') {
        priceInput.value = '320000';
        oldPriceInput.value = '390000';
    } else if (rarity === 'premium_rare') {
        priceInput.value = '550000';
        oldPriceInput.value = '680000';
    }
}

function handleSaveProductForm(e) {
    e.preventDefault();
    const id = document.getElementById('crud-prod-id').value;
    const title = document.getElementById('crud-prod-title').value.trim();
    const category = document.getElementById('crud-prod-category').value;
    const rarity = document.getElementById('crud-prod-rarity').value;
    const price = parseInt(document.getElementById('crud-prod-price').value) || 0;
    const oldPrice = parseInt(document.getElementById('crud-prod-old-price').value) || Math.round(price * 1.25);
    const image = document.getElementById('crud-prod-image').value.trim();
    const meaning = document.getElementById('crud-prod-meaning').value.trim();
    const stock = parseInt(document.getElementById('crud-prod-stock').value) || 0;
    const inStock = document.getElementById('crud-prod-status').checked;

    // Requirement 5 validation: starting price MUST be > 100,000 VND
    if (price < 100000) {
        alert('Quy chuẩn sàn HIULY: Giá bán cơ sở của hoa tươi phải từ 100.000 VNĐ trở lên!');
        return;
    }

    const categoryNames = {
        'sinh-nhat': 'Hoa Sinh Nhật',
        'khai-truong': 'Hoa Khai Trương',
        'tinh-yeu': 'Hoa Tình Yêu',
        'lan-ho-diep': 'Lan Hồ Điệp',
        'gio-hoa': 'Giỏ Hoa Cao Cấp'
    };

    const vId = currentUser?.vendorId || 'vnd-01';

    if (id) {
        // Edit existing product
        const p = marketplaceProducts.find(prod => prod.id === id);
        if (p) {
            p.title = title;
            p.category = category;
            p.categoryName = categoryNames[category] || 'Hoa Tươi';
            p.rarity = rarity;
            p.price = price;
            p.oldPrice = oldPrice;
            p.image = image;
            p.meaning = meaning;
            p.stock = stock;
            p.inStock = inStock;
            showToast(`Đã cập nhật bó hoa "${title}" thành công!`);
        }
    } else {
        // Create new product
        const newProd = {
            id: 'fl-' + Date.now(),
            vendorId: vId,
            title,
            category,
            categoryName: categoryNames[category] || 'Hoa Tươi',
            price,
            oldPrice,
            rating: 5.0,
            soldCount: 0,
            image,
            meaning,
            isFlashSale: false,
            stock,
            rarity,
            inStock
        };
        marketplaceProducts.unshift(newProd);
        showToast(`🎉 Đã thêm bó hoa mới "${title}" vào gian hàng!`);
    }

    saveState();
    closeModal('product-crud-modal');
    renderSellerCenterView();
    renderProducts();
}

// =============================================================================
// 11. CATALOG RENDERING (PRESERVED ALL 36 PRODUCTS WITH ACCURATE DISTANCE & PRICES)
// =============================================================================
function renderProducts(searchQuery = '') {
    const grid = document.getElementById('product-grid-container');
    if (!grid) return;

    const normQuery = removeVietnameseTones(searchQuery.trim());
    let enriched = marketplaceProducts
        .filter(p => p.inStock !== false)
        .map(p => getProductWithVendorAndDistance(p));

    let filtered = enriched.filter(p => {
        // Category filter
        if (activeCategory !== 'all' && p.category !== activeCategory) return false;

        // Radius filter (<5km, <15km, <40km, <80km)
        if (activeRadiusLimit !== 'all') {
            const maxKm = parseFloat(activeRadiusLimit);
            if (p.distanceKm > maxKm) return false;
        }

        // Search query
        if (!normQuery) return true;
        const normTitle = removeVietnameseTones(p.title);
        const normShop = removeVietnameseTones(p.vendor.shopName);
        const normCat = removeVietnameseTones(p.categoryName);
        return normTitle.includes(normQuery) || normShop.includes(normQuery) || normCat.includes(normQuery);
    });

    // Sorting
    const sortVal = document.getElementById('sort-select') ? document.getElementById('sort-select').value : 'distance';
    if (sortVal === 'distance') {
        filtered.sort((a, b) => a.distanceKm - b.distanceKm);
    } else if (sortVal === 'low-to-high') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortVal === 'high-to-low') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortVal === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align:center; padding: 48px; background:#fff; border-radius:16px;">
                <p style="font-size:44px;">🌸</p>
                <h3 style="font-size:18px; color:#1e293b; margin:10px 0;">Không có tiệm hoa nào trong bán kính đã chọn</h3>
                <p style="color:#64748b; font-size:14px;">Bạn có thể mở rộng bán kính lên 15km hoặc chọn "Tất Cả (<80km)" để xem đầy đủ 15 tiệm hoa nghệ thuật.</p>
                <button class="btn-primary" style="margin-top:16px;" onclick="filterByRadius('all')">Xem Tất Cả 15 Tiệm Hoa</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <!-- SHOP BAR HEADER -->
            <div class="vendor-card-header">
                <div class="vendor-info-badge" onclick="navigateTo('storefront', { vendorId: '${p.vendor.id}' })">
                    <img src="${p.vendor.avatar}" alt="logo" onerror="this.onerror=null; this.src='assets/images/flower_1.png';" style="width:20px; height:20px; border-radius:50%; object-fit:cover;">
                    <span class="${p.vendor.badge === 'mall' ? 'badge-mall' : 'badge-favorite'}">${p.vendor.badgeText}</span>
                    <strong style="max-width:110px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${p.vendor.shopName}</strong>
                </div>
                <div style="display:flex; align-items:center; gap:6px;">
                    <span class="distance-badge">📍 ${p.distanceKm}km</span>
                    <button class="btn-visit-shop-sm" onclick="navigateTo('storefront', { vendorId: '${p.vendor.id}' })">Ghé Shop</button>
                </div>
            </div>

            <!-- PRODUCT IMAGE & FLASH SALE BADGE -->
            <div class="product-img-wrapper" onclick="navigateTo('product', { productId: '${p.id}' })">
                <img src="${p.image}" alt="${p.title}" loading="lazy">
                ${p.isFlashSale ? '<span class="sale-badge">⚡ FLASH SALE</span>' : ''}
                <span class="speed-delivery-pill">${p.deliveryEstimate.badge}</span>
            </div>
            
            <!-- PRODUCT DETAILS -->
            <div class="product-info">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span class="product-cat">${p.categoryName}</span>
                    <span class="rarity-badge" style="font-size:9px; padding:1px 6px;">${p.rarity === 'common' ? 'Hồng ta/Cúc' : (p.rarity === 'imported_mid' ? 'Nhập khẩu' : 'Quý hiếm')}</span>
                </div>
                <h3 class="product-title" onclick="navigateTo('product', { productId: '${p.id}' })">${p.title}</h3>
                
                <div class="product-meta">
                    <span class="stars">★ ${p.rating}</span>
                    <span>• Đã bán ${p.soldCount > 1000 ? (p.soldCount/1000).toFixed(1) + 'k' : p.soldCount}</span>
                </div>
                
                <div class="price-row">
                    <span class="current-price">${formatCurrency(p.price)}</span>
                    ${p.oldPrice ? `<span class="old-price">${formatCurrency(p.oldPrice)}</span>` : ''}
                </div>

                <div class="card-actions" style="margin-top:10px;">
                    <button class="btn-secondary flex-1" onclick="navigateTo('product', { productId: '${p.id}' })">Chi Tiết</button>
                    <button class="btn-primary" onclick="handleAddToCartClick('${p.id}')">🛒 Thêm</button>
                </div>
            </div>
        </div>
    `).join('');

    if (window.lucide) lucide.createIcons();
}

// =============================================================================
// 12. CART & SHOP GROUPING ENGINE (SHOPEE STYLE ORDER SPLITTING)
// =============================================================================
function requireAuth(callbackAction) {
    if (currentUser) {
        if (typeof callbackAction === 'function') callbackAction();
        return true;
    }
    openAuthModal('login');
    showToast('Vui lòng đăng nhập tài khoản để tiếp tục!');
    return false;
}

function handleAddToCartClick(productId, qty = 1, cardMsg = '') {
    if (!requireAuth()) return;
    addToCart(productId, qty, cardMsg);
}

function addToCart(productId, qty = 1, cardMsg = '', size = 'standard') {
    const prod = marketplaceProducts.find(p => p.id === productId);
    if (!prod) return;

    const calculatedPrice = calculateFlowerPrice(prod.price, prod.rarity, size);
    const cartItemId = `${productId}-${size}`;

    const existing = cart.find(item => item.cartItemId === cartItemId);
    if (existing) {
        existing.qty += qty;
        if (cardMsg) existing.cardMsg = cardMsg;
    } else {
        cart.push({
            ...prod,
            cartItemId,
            price: calculatedPrice,
            size,
            qty,
            cardMsg
        });
    }

    saveState();
    updateCartBadge();
    showToast(`Đã thêm "${prod.title}" (${size === 'giant' ? 'Bó Khổng Lồ' : (size === 'large' ? 'Bó Lớn' : 'Tiêu Chuẩn')}) vào giỏ hàng!`);
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-count-badge');
    const drawerCount = document.getElementById('cart-item-count-text');
    if (badge) badge.innerText = totalItems;
    if (drawerCount) drawerCount.innerText = totalItems;
}

function toggleCartDrawer(open) {
    const drawer = document.getElementById('cart-drawer-overlay');
    if (!drawer) return;
    if (open) {
        renderCartDrawer();
        drawer.classList.remove('hidden');
    } else {
        drawer.classList.add('hidden');
    }
}

function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:48px 0; color:#64748b;">
                <p style="font-size:44px;">🧺</p>
                <p style="font-weight:600;">Giỏ hàng của bạn đang trống!</p>
                <button class="btn-primary" style="margin-top:14px;" onclick="toggleCartDrawer(false); navigateTo('home')">Khám Phá Hoa Tươi</button>
            </div>
        `;
        calculateCartTotals();
        return;
    }

    // Group items by vendorId
    const grouped = {};
    cart.forEach(item => {
        const vId = item.vendorId || 'vnd-01';
        if (!grouped[vId]) {
            const v = VENDORS.find(vnd => vnd.id === vId) || VENDORS[0];
            grouped[vId] = { vendor: v, items: [] };
        }
        grouped[vId].items.push(item);
    });

    let html = '';
    for (const vId in grouped) {
        const group = grouped[vId];
        const v = group.vendor;
        const currentShopVoucher = shopVouchers[vId] || '';

        html += `
            <div class="cart-shop-group">
                <div class="cart-shop-header">
                    <div class="cart-shop-title">
                        <img src="${v.avatar}" onerror="this.onerror=null; this.src='assets/images/flower_1.png';" style="width:22px; height:22px; border-radius:50%; object-fit:cover;">
                        <span class="${v.badge === 'mall' ? 'badge-mall' : 'badge-favorite'}">${v.badgeText}</span>
                        <strong>${v.shopName}</strong>
                    </div>
                    <span style="font-size:11px; color:#0284c7;">📍 ${v.districtName}</span>
                </div>

                <div class="cart-shop-body">
                    ${group.items.map(item => `
                        <div style="display:flex; gap:12px; margin-bottom:12px; padding-bottom:12px; border-bottom:1px solid #f1f5f9;">
                            <img src="${item.image}" onerror="this.onerror=null; this.src='assets/images/flower_1.png';" style="width:65px; height:65px; object-fit:cover; border-radius:8px;">
                            <div style="flex:1;">
                                <h4 style="font-size:13px; font-weight:700;">${item.title}</h4>
                                <div style="font-size:11px; color:#64748b;">Kích thước: <strong>${item.size === 'giant' ? 'Khổng Lồ (+350k)' : (item.size === 'large' ? 'Bó Lớn (+150k)' : 'Tiêu Chuẩn')}</strong></div>
                                <p style="color:#e11d48; font-weight:800; font-size:13px; margin:2px 0;">${formatCurrency(item.price)}</p>
                                ${item.cardMsg ? `<p style="font-size:11px; color:#854d0e; font-style:italic;">💌 Thiệp: "${item.cardMsg}"</p>` : ''}
                                <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
                                    <button onclick="updateCartQty('${item.cartItemId || item.id}', -1)" style="padding:2px 8px; border:1px solid #cbd5e1; background:#fff; border-radius:4px; cursor:pointer;">-</button>
                                    <span style="font-weight:700; font-size:13px;">${item.qty}</span>
                                    <button onclick="updateCartQty('${item.cartItemId || item.id}', 1)" style="padding:2px 8px; border:1px solid #cbd5e1; background:#fff; border-radius:4px; cursor:pointer;">+</button>
                                    <button onclick="removeFromCart('${item.cartItemId || item.id}')" style="color:#ef4444; border:none; background:none; cursor:pointer; margin-left:auto; font-size:12px;">Xóa</button>
                                </div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <div class="cart-shop-voucher-row">
                    <span>Mã tiệm hoa:</span>
                    <div style="display:flex; gap:6px;">
                        <input type="text" id="shop-v-${vId}" placeholder="Mã shop (vd: SHOP20K)" value="${currentShopVoucher}">
                        <button class="btn-apply-shop-v" onclick="applyShopVoucher('${vId}')">Dùng</button>
                    </div>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
    calculateCartTotals();
}

function updateCartQty(cartItemId, delta) {
    const item = cart.find(i => (i.cartItemId || i.id) === cartItemId);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter(i => (i.cartItemId || i.id) !== cartItemId);
    }
    saveState();
    updateCartBadge();
    renderCartDrawer();
}

function removeFromCart(cartItemId) {
    cart = cart.filter(i => (i.cartItemId || i.id) !== cartItemId);
    saveState();
    updateCartBadge();
    renderCartDrawer();
}

function applyShopVoucher(vendorId) {
    const input = document.getElementById(`shop-v-${vendorId}`);
    if (!input) return;
    const code = input.value.trim().toUpperCase();
    if (!code) return;
    shopVouchers[vendorId] = code;
    showToast(`Đã áp dụng mã giảm giá tiệm: ${code}`);
    calculateCartTotals();
}

function applyCartVoucher(code = null) {
    const voucherInput = document.getElementById('cart-voucher-code');
    const appliedCode = code || (voucherInput ? voucherInput.value.trim().toUpperCase() : '');

    if (!appliedCode) {
        showToast('Vui lòng nhập mã voucher!');
        return;
    }

    if (appliedCode === 'HIULYNEW10' || appliedCode === 'FREESHIP50K' || appliedCode === 'HOA50K') {
        platformVoucher = appliedCode;
        if (voucherInput) voucherInput.value = appliedCode;
        showToast(`🎉 Áp dụng thành công Voucher sàn: ${appliedCode}!`);
        calculateCartTotals();
    } else {
        alert('Mã giảm giá không hợp lệ. Vui lòng thử lại!');
    }
}

function calculateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let platformDiscount = 0;

    if (platformVoucher === 'HIULYNEW10') {
        platformDiscount = Math.round(subtotal * 0.1);
    } else if (platformVoucher === 'FREESHIP50K' && subtotal >= 499000) {
        platformDiscount = 50000;
    } else if (platformVoucher === 'HOA50K') {
        platformDiscount = 50000;
    }

    let shopDiscount = 0;
    for (const vId in shopVouchers) {
        if (shopVouchers[vId]) shopDiscount += 20000;
    }

    const total = Math.max(0, subtotal - platformDiscount - shopDiscount);

    const subtotalEl = document.getElementById('summary-subtotal');
    const totalEl = document.getElementById('summary-total');
    const rowDisc = document.getElementById('row-discount');
    const discEl = document.getElementById('summary-discount');
    const rowShopDisc = document.getElementById('row-shop-discount');
    const shopDiscEl = document.getElementById('summary-shop-discount');

    if (subtotalEl) subtotalEl.innerText = formatCurrency(subtotal);
    if (totalEl) totalEl.innerText = formatCurrency(total);

    if (platformDiscount > 0) {
        if (rowDisc) rowDisc.style.display = 'flex';
        if (discEl) discEl.innerText = `-${formatCurrency(platformDiscount)}`;
    } else {
        if (rowDisc) rowDisc.style.display = 'none';
    }

    if (shopDiscount > 0) {
        if (rowShopDisc) rowShopDisc.style.display = 'flex';
        if (shopDiscEl) shopDiscEl.innerText = `-${formatCurrency(shopDiscount)}`;
    } else {
        if (rowShopDisc) rowShopDisc.style.display = 'none';
    }
}

// =============================================================================
// 13. CHECKOUT & SUB-ORDER SPLITTING ENGINE
// =============================================================================
function openCheckoutModal() {
    if (!requireAuth()) return;
    if (cart.length === 0) {
        showToast('Giỏ hàng của bạn đang trống!');
        return;
    }

    toggleCartDrawer(false);

    const previewContainer = document.getElementById('checkout-splitting-preview');
    const grouped = {};
    cart.forEach(item => {
        const vId = item.vendorId || 'vnd-01';
        if (!grouped[vId]) {
            const v = VENDORS.find(vnd => vnd.id === vId) || VENDORS[0];
            grouped[vId] = { vendor: v, items: [] };
        }
        grouped[vId].items.push(item);
    });

    let previewHtml = '<h4 style="margin-bottom:10px; font-size:13px; color:#475569;">📋 Xem trước phân tách đơn hàng con:</h4>';
    for (const vId in grouped) {
        const g = grouped[vId];
        const subSum = g.items.reduce((s, i) => s + (i.price * i.qty), 0);
        previewHtml += `
            <div style="background:#fff; border:1px solid #e2e8f0; border-radius:6px; padding:8px 12px; margin-bottom:6px; display:flex; justify-content:space-between; font-size:12px;">
                <div>
                    <strong>🏬 ${g.vendor.shopName}</strong> <span class="badge-mall">${g.vendor.badgeText}</span>
                    <div style="color:#64748b;">${g.items.map(i => i.title + ' (x' + i.qty + ')').join(', ')}</div>
                </div>
                <strong style="color:#e11d48;">${formatCurrency(subSum)}</strong>
            </div>
        `;
    }
    previewContainer.innerHTML = previewHtml;

    // Total for VietQR
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const disc = platformVoucher === 'HIULYNEW10' ? Math.round(subtotal * 0.1) : 0;
    const total = Math.max(0, subtotal - disc);
    const orderNo = 'HL-ORD-' + Math.floor(1000 + Math.random() * 9000);

    document.getElementById('vq-amount').innerText = formatCurrency(total);
    document.getElementById('vq-memo').innerText = orderNo;

    const qrUrl = `https://img.vietqr.io/image/MB-999988886666-compact2.png?amount=${total}&addInfo=${orderNo}&accountName=HIULY%20MARKETPLACE`;
    document.getElementById('vietqr-img').src = qrUrl;

    // Fill customer defaults if logged in
    if (currentUser) {
        document.getElementById('co-name').value = currentUser.name;
        document.getElementById('co-phone').value = currentUser.phone;
    }

    const coDate = document.getElementById('co-date');
    if (coDate && !coDate.value) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        coDate.value = tomorrow.toISOString().split('T')[0];
    }

    document.getElementById('checkout-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

function handlePlaceOrder(event) {
    event.preventDefault();

    const name = document.getElementById('co-name').value;
    const phone = document.getElementById('co-phone').value;
    const address = document.getElementById('co-address').value;
    const date = document.getElementById('co-date').value;
    const time = document.getElementById('co-time').value;
    const cardMsg = document.getElementById('co-card-msg').value;

    const parentOrderId = document.getElementById('vq-memo').innerText;

    const grouped = {};
    cart.forEach(item => {
        const vId = item.vendorId || 'vnd-01';
        if (!grouped[vId]) {
            const v = VENDORS.find(vnd => vnd.id === vId) || VENDORS[0];
            grouped[vId] = { vendor: v, items: [] };
        }
        grouped[vId].items.push(item);
    });

    let subIndex = 1;
    const createdSuborders = [];

    for (const vId in grouped) {
        const group = grouped[vId];
        const v = group.vendor;
        const subtotal = group.items.reduce((s, i) => s + (i.price * i.qty), 0);
        const commRate = v.commissionRate || 8.0;
        const commFee = Math.round((subtotal * commRate) / 100);
        const netVendor = subtotal - commFee;

        const subOrder = {
            id: `${parentOrderId}-S${subIndex}`,
            parentId: parentOrderId,
            vendorId: v.id,
            shopName: v.shopName,
            customerName: name,
            phone: phone,
            address: address,
            deliveryDate: date,
            deliveryTime: time,
            cardMsg: cardMsg,
            items: [...group.items],
            subtotal: subtotal,
            commissionFee: commFee,
            vendorNet: netVendor,
            status: 'wc-crafting-flowers',
            statusText: '🌸 Đang cắm hoa',
            createdAt: new Date().toLocaleString('vi-VN')
        };

        subOrders.unshift(subOrder);
        createdSuborders.push(subOrder);
        v.walletPending += netVendor;
        subIndex++;
    }

    cart = [];
    saveState();
    updateCartBadge();
    closeModal('checkout-modal');

    alert(`🎉 ĐẶT HOA THÀNH CÔNG!\\nMã đơn mẹ: ${parentOrderId}\\nĐơn hàng đã được tách tự động cho ${createdSuborders.length} tiệm hoa phụ trách.`);
    openMyOrdersModal();
}

function updateSubOrderStatus(subOrderId, newStatus) {
    const o = subOrders.find(ord => ord.id === subOrderId);
    if (!o) return;
    o.status = newStatus;
    if (newStatus === 'wc-crafting-flowers') o.statusText = '🌸 Đang cắm hoa';
    if (newStatus === 'wc-packed-flowers') o.statusText = '📦 Đã đóng gói';
    if (newStatus === 'wc-delivering-flowers') o.statusText = '🛵 Đang giao hỏa tốc';
    if (newStatus === 'wc-completed') o.statusText = '✅ Giao thành công';

    saveState();
    renderSellerCenterView();
    showToast(`Đã chuyển đơn ${subOrderId} sang "${o.statusText}"`);
}

// =============================================================================
// 14. AUTH & USER PROFILE MANAGEMENT
// =============================================================================
function updateAuthUI() {
    const authActionsBox = document.getElementById('header-auth-actions');
    if (!authActionsBox) return;

    if (currentUser) {
        const isVendor = currentUser.role === 'vendor';
        authActionsBox.innerHTML = `
            <div class="user-profile-dropdown">
                <div class="user-trigger-btn" onclick="toggleUserDropdown(event)">
                    <img src="${currentUser.avatar || 'assets/images/flower_1.png'}" class="user-avatar-sm" alt="Avatar">
                    <span class="user-name-label">${currentUser.name}</span>
                    <i data-lucide="chevron-down" style="width:14px; height:14px;"></i>
                </div>
                <div class="user-dropdown-menu" id="user-dropdown-menu">
                    <a href="javascript:void(0)" onclick="openMyOrdersModal()"><i data-lucide="package"></i> Đơn Mua</a>
                    ${isVendor ? `
                        <a href="javascript:void(0)" onclick="openSellerCenter()" style="color:#e11d48; font-weight:700;">
                            <i data-lucide="store"></i> Kênh Người Bán / Tiệm Của Tôi
                        </a>
                    ` : `
                        <a href="javascript:void(0)" onclick="openVendorRegistrationModal()" style="color:#0284c7;">
                            <i data-lucide="store"></i> Đăng Ký Mở Tiệm Hoa
                        </a>
                    `}
                    <div style="border-top:1px solid #f1f5f9; margin:4px 0;"></div>
                    <a href="javascript:void(0)" onclick="handleLogout()" style="color:#ef4444;"><i data-lucide="log-out"></i> Đăng Xuất</a>
                </div>
            </div>
        `;
    } else {
        authActionsBox.innerHTML = `
            <div class="guest-auth-links">
                <a href="javascript:void(0)" onclick="openAuthModal('register')">Đăng Ký</a>
                <span class="divider">|</span>
                <a href="javascript:void(0)" onclick="openAuthModal('login')">Đăng Nhập</a>
            </div>
        `;
    }
    if (window.lucide) lucide.createIcons();
}

function toggleUserDropdown(e) {
    e.stopPropagation();
    const menu = document.getElementById('user-dropdown-menu');
    if (menu) menu.classList.toggle('show');
}

document.addEventListener('click', () => {
    const menu = document.getElementById('user-dropdown-menu');
    if (menu) menu.classList.remove('show');
});

function openAuthModal(defaultTab = 'login') {
    switchAuthTab(defaultTab);
    document.getElementById('login-error-msg').classList.add('hidden');
    document.getElementById('auth-modal').classList.remove('hidden');
}

function switchAuthTab(tab) {
    document.getElementById('tab-login-btn').classList.toggle('active', tab === 'login');
    document.getElementById('tab-register-btn').classList.toggle('active', tab === 'register');
    document.getElementById('login-form').classList.toggle('hidden', tab !== 'login');
    document.getElementById('register-form').classList.toggle('hidden', tab !== 'register');
}

function fillQuickLogin(email, pass) {
    document.getElementById('login-email').value = email;
    document.getElementById('login-password').value = pass;
}

function handleLoginSubmit(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-password').value;
    const errorBox = document.getElementById('login-error-msg');

    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === pass);

    if (found) {
        currentUser = found;
        saveState();
        updateAuthUI();
        closeModal('auth-modal');
        showToast(`Đăng nhập thành công! Xin chào ${currentUser.name}`);
    } else {
        errorBox.innerText = '❌ Sai Email hoặc Mật khẩu.';
        errorBox.classList.remove('hidden');
    }
}

function handleRegisterSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value;
    const pass = document.getElementById('reg-password').value;
    const isFloristCheck = document.getElementById('reg-is-florist').checked;

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        alert('Email này đã tồn tại! Vui lòng chọn Đăng Nhập.');
        return;
    }

    const newUser = {
        id: 'usr-' + Date.now(),
        name,
        email,
        phone,
        password: pass,
        role: isFloristCheck ? 'vendor' : 'buyer',
        vendorId: isFloristCheck ? 'vnd-01' : null,
        avatar: 'assets/images/flower_1.png'
    };

    users.push(newUser);
    currentUser = newUser;
    saveState();
    updateAuthUI();
    closeModal('auth-modal');
    showToast(`Đăng ký thành công! Chào mừng ${currentUser.name} đến với HIULY.`);
}

function handleLogout() {
    currentUser = null;
    saveState();
    updateAuthUI();
    showToast('Đã đăng xuất tài khoản!');
}

function openVendorRegistrationModal() {
    document.getElementById('vendor-register-modal').classList.remove('hidden');
}

function handleVendorRegistrationSubmit(e) {
    e.preventDefault();
    if (!currentUser) return;

    const shopName = document.getElementById('vreg-shop-name').value;
    currentUser.role = 'vendor';
    currentUser.vendorId = 'vnd-01';

    saveState();
    updateAuthUI();
    closeModal('vendor-register-modal');
    showToast(`🎉 CHÚC MỪNG! Gian hàng "${shopName}" đã được kích hoạt.`);
    openSellerCenter();
}

function openMyOrdersModal() {
    if (!requireAuth()) return;
    const container = document.getElementById('my-orders-list-container');
    if (!container) return;

    if (subOrders.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:24px; color:#64748b;">Bạn chưa có đơn đặt hoa nào.</p>';
    } else {
        container.innerHTML = subOrders.map(o => `
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:16px; border-radius:12px; margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <div>
                        <strong style="color:#e11d48; font-size:15px;">Mã Đơn Con: ${o.id}</strong>
                        <span style="font-size:12px; color:#64748b; display:block;">Tiệm: <strong>${o.shopName}</strong></span>
                    </div>
                    <span class="status-badge-flower status-crafting">${o.statusText}</span>
                </div>
                <p><strong>Người nhận:</strong> ${o.customerName} - ${o.phone}</p>
                <p><strong>Hẹn ngày giao:</strong> ${o.deliveryDate} (${o.deliveryTime})</p>
                ${o.cardMsg ? `<p style="color:#be185d; font-style:italic;">💌 Lời chúc thiệp: "${o.cardMsg}"</p>` : ''}
                <div style="margin:10px 0; border-top:1px dashed #cbd5e1; padding-top:10px;">
                    ${o.items.map(i => `<div style="font-size:13px;">• ${i.title} (x${i.qty})</div>`).join('')}
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #e2e8f0; padding-top:8px;">
                    <button class="btn-visit-shop-sm" onclick="handleChatClick('${o.vendorId}')">Chat với Tiệm 💬</button>
                    <p style="font-weight:800; font-size:15px; color:#be185d;">Tổng: ${formatCurrency(o.subtotal)}</p>
                </div>
            </div>
        `).join('');
    }

    document.getElementById('my-orders-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

function handleChatClick(vendorId) {
    if (!requireAuth()) return;
    openFloristChat(vendorId);
}

function openFloristChat(vendorId) {
    const v = VENDORS.find(vnd => vnd.id === vendorId) || VENDORS[0];
    currentChatVendor = v;

    document.getElementById('chat-shop-title').innerText = v.shopName;
    document.getElementById('florist-chat-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

function handleSendChatMessage(e) {
    e.preventDefault();
    const input = document.getElementById('chat-input-text');
    const text = input.value.trim();
    if (!text) return;

    const container = document.getElementById('chat-messages-container');
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.innerText = text;
    container.appendChild(userBubble);
    input.value = '';

    setTimeout(() => {
        const botBubble = document.createElement('div');
        botBubble.className = 'chat-bubble bot';
        botBubble.innerText = `🌸 Dạ chào bạn! ${currentChatVendor.shopName} đã nhận được tin nhắn. Shop sẽ cắm hoa tươi mới và giao hỏa tốc tận tay bạn theo đúng yêu cầu ạ!`;
        container.appendChild(botBubble);
        container.scrollTop = container.scrollHeight;
    }, 800);

    container.scrollTop = container.scrollHeight;
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}

function scrollToShop() {
    navigateTo('home');
    const el = document.getElementById('shop-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function togglePayDetail(method) {
    const box = document.getElementById('pay-detail-vietqr');
    box.style.display = (method === 'vietqr') ? 'block' : 'none';
}

function checkWelcomePopup() {
    const welcomed = localStorage.getItem('hiuly_welcomed');
    if (!welcomed) {
        setTimeout(() => {
            const modal = document.getElementById('welcome-modal');
            if (modal) modal.classList.remove('hidden');
        }, 1200);
    }
}

function claimWelcomeVoucher() {
    platformVoucher = 'HIULYNEW10';
    localStorage.setItem('hiuly_welcomed', 'true');
    closeModal('welcome-modal');
    showToast('🎉 ĐÃ NHẬN VOUCHER HIULYNEW10! Giảm 10% cho đơn đặt hoa đầu tiên.');
    toggleCartDrawer(true);
}

function closeWelcomeModalForever() {
    localStorage.setItem('hiuly_welcomed', 'true');
    closeModal('welcome-modal');
}

// LIVE SEARCH LISTENER
function setupLiveSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const normQuery = removeVietnameseTones(query.trim());
        renderProducts(query);

        if (!normQuery) {
            searchResults.classList.add('hidden');
            return;
        }

        const matches = marketplaceProducts.filter(p => {
            const normTitle = removeVietnameseTones(p.title);
            const normCat = removeVietnameseTones(p.categoryName);
            return normTitle.includes(normQuery) || normCat.includes(normQuery);
        });

        if (matches.length === 0) {
            searchResults.innerHTML = '<div style="padding:16px; text-align:center; color:#64748b; font-size:13px;">Không tìm thấy hoa phù hợp</div>';
        } else {
            searchResults.innerHTML = matches.slice(0, 5).map(p => `
                <div class="search-item" onclick="navigateTo('product', { productId: '${p.id}' })">
                    <img src="${p.image}" alt="${p.title}">
                    <div class="search-item-info">
                        <div class="search-item-title">${p.title}</div>
                        <div class="search-item-price">${formatCurrency(p.price)}</div>
                    </div>
                </div>
            `).join('');
        }
        searchResults.classList.remove('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.add('hidden');
        }
    });
}

function searchKeyword(keyword) {
    const input = document.getElementById('search-input');
    if (input) {
        input.value = keyword;
        renderProducts(keyword);
        scrollToShop();
    }
}

// =============================================================================
// HERO SLIDESHOW LOGIC
// =============================================================================
let currentHeroSlide = 0;
let heroSlideTimer = null;

function showHeroSlide(index) {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-slide-dots .dot');
    if (!slides || slides.length === 0) return;

    if (index >= slides.length) currentHeroSlide = 0;
    else if (index < 0) currentHeroSlide = slides.length - 1;
    else currentHeroSlide = index;

    slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === currentHeroSlide);
    });

    if (dots && dots.length > 0) {
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentHeroSlide);
        });
    }
}

function changeHeroSlide(direction) {
    showHeroSlide(currentHeroSlide + direction);
    resetHeroSlideTimer();
}

function setHeroSlide(index) {
    showHeroSlide(index);
    resetHeroSlideTimer();
}

function startHeroSlideTimer() {
    stopHeroSlideTimer();
    heroSlideTimer = setInterval(() => {
        showHeroSlide(currentHeroSlide + 1);
    }, 2500);
}

function stopHeroSlideTimer() {
    if (heroSlideTimer) {
        clearInterval(heroSlideTimer);
        heroSlideTimer = null;
    }
}

function resetHeroSlideTimer() {
    stopHeroSlideTimer();
    startHeroSlideTimer();
}

function initHeroSlideshow() {
    const container = document.getElementById('hero-slideshow');
    if (!container) return;

    container.addEventListener('mouseenter', stopHeroSlideTimer);
    container.addEventListener('mouseleave', startHeroSlideTimer);

    // Touch swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;
    container.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    container.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        if (touchEndX < touchStartX - 40) {
            changeHeroSlide(1);
        } else if (touchEndX > touchStartX + 40) {
            changeHeroSlide(-1);
        }
    }, { passive: true });

    startHeroSlideTimer();
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    initHeroSlideshow();

    // Categories chip listeners
    document.querySelectorAll('.cat-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.dataset.category;
            renderProducts();
        });
    });

    const openCartBtn = document.getElementById('btn-open-cart');
    if (openCartBtn) {
        openCartBtn.addEventListener('click', () => toggleCartDrawer(true));
    }

    setupLiveSearch();
    updateAuthUI();
    renderProducts();
    updateCartBadge();
    checkWelcomePopup();

    // Check URL Hash for initial route
    const hash = window.location.hash;
    if (hash.startsWith('#/shop/')) {
        const vId = hash.replace('#/shop/', '');
        navigateTo('storefront', { vendorId: vId }, false);
    } else if (hash.startsWith('#/product/')) {
        const pId = hash.replace('#/product/', '');
        navigateTo('product', { productId: pId }, false);
    } else {
        navigateTo('home', {}, false);
    }
});