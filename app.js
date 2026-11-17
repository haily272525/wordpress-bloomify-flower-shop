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
const INITIAL_VENDORS = [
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
// =============================================================================
// 3. FULL CATALOG OF ALL 495 DISTINCT UNIQUE FLOWER PRODUCTS (NO DUPLICATES)
// =============================================================================
const ALL_PRODUCTS = [
    { id: "fl-001", vendorId: "vnd-01", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Nghệ Thuật #1", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 245000, oldPrice: 294000, rating: 4.7, soldCount: 85, image: "assets/images/1.png", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: true, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-002", vendorId: "vnd-02", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Nghệ Thuật #2", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 190000, oldPrice: 230000, rating: 4.8, soldCount: 102, image: "assets/images/10.png", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-003", vendorId: "vnd-03", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Nghệ Thuật #3", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 250000, oldPrice: 305000, rating: 4.9, soldCount: 119, image: "assets/images/1000.jpg", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 17, rarity: "common", inStock: true },
    { id: "fl-004", vendorId: "vnd-04", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Nghệ Thuật #4", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 800000, rating: 5, soldCount: 136, image: "assets/images/111.jpg", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-005", vendorId: "vnd-05", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Nghệ Thuật #5", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 378000, rating: 4.7, soldCount: 153, image: "assets/images/13.jpg", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 19, rarity: "common", inStock: true },
    { id: "fl-006", vendorId: "vnd-06", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Thủ Đô Edition #6", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 480000, oldPrice: 600000, rating: 4.8, soldCount: 170, image: "assets/images/14.png", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 20, rarity: "premium_rare", inStock: true },
    { id: "fl-007", vendorId: "vnd-07", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Thủ Đô Edition #7", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 340000, oldPrice: 428000, rating: 4.9, soldCount: 187, image: "assets/images/15.png", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-008", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Thủ Đô Edition #8", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 295000, oldPrice: 375000, rating: 5, soldCount: 204, image: "assets/images/16.jpg", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: true, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-009", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Thủ Đô Edition #9", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1101000, rating: 4.7, soldCount: 221, image: "assets/images/18.jpg", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-010", vendorId: "vnd-10", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Thủ Đô Edition #10", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 651000, rating: 4.8, soldCount: 238, image: "assets/images/19.jpg", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-011", vendorId: "vnd-11", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Signature Collection #11", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 380000, oldPrice: 494000, rating: 4.9, soldCount: 255, image: "assets/images/2.png", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-012", vendorId: "vnd-12", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Signature Collection #12", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 180000, oldPrice: 236000, rating: 5, soldCount: 272, image: "assets/images/20.jpg", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-013", vendorId: "vnd-13", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Signature Collection #13", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 780000, oldPrice: 1030000, rating: 4.7, soldCount: 289, image: "assets/images/222.jpg", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-014", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Signature Collection #14", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1363000, rating: 4.8, soldCount: 306, image: "assets/images/23.jpg", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-015", vendorId: "vnd-15", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Signature Collection #15", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 422000, rating: 4.9, soldCount: 323, image: "assets/images/23.webp", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-016", vendorId: "vnd-01", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Luxury Floral #16", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 360000, oldPrice: 432000, rating: 5, soldCount: 340, image: "assets/images/26.png", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-017", vendorId: "vnd-02", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Luxury Floral #17", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 160000, oldPrice: 194000, rating: 4.7, soldCount: 357, image: "assets/images/333.jpg", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-018", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Luxury Floral #18", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 850000, oldPrice: 1037000, rating: 4.8, soldCount: 374, image: "assets/images/444.jpg", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 32, rarity: "premium_rare", inStock: true },
    { id: "fl-019", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Luxury Floral #19", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2294000, rating: 4.9, soldCount: 391, image: "assets/images/555.jpg", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-020", vendorId: "vnd-05", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Luxury Floral #20", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 632000, rating: 5, soldCount: 408, image: "assets/images/6.png", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-021", vendorId: "vnd-06", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Hàn Quốc Mới #21", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 260000, oldPrice: 325000, rating: 4.7, soldCount: 425, image: "assets/images/666.jpg", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 35, rarity: "common", inStock: true },
    { id: "fl-022", vendorId: "vnd-07", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Hàn Quốc Mới #22", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 190000, oldPrice: 239000, rating: 4.8, soldCount: 442, image: "assets/images/777.jpg", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: true, stock: 36, rarity: "common", inStock: true },
    { id: "fl-023", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Hàn Quốc Mới #23", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 650000, oldPrice: 826000, rating: 4.9, soldCount: 459, image: "assets/images/8.png", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-024", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Hàn Quốc Mới #24", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1965000, rating: 5, soldCount: 476, image: "assets/images/888.jpg", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-025", vendorId: "vnd-10", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Hàn Quốc Mới #25", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 439000, rating: 4.7, soldCount: 493, image: "assets/images/9.png", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 39, rarity: "common", inStock: true },
    { id: "fl-026", vendorId: "vnd-11", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Parisian Charm #26", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 635000, oldPrice: 826000, rating: 4.8, soldCount: 510, image: "assets/images/999.jpg", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 15, rarity: "premium_rare", inStock: true },
    { id: "fl-027", vendorId: "vnd-12", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Parisian Charm #27", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 310000, oldPrice: 406000, rating: 4.9, soldCount: 527, image: "assets/images/ABRO9238.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-028", vendorId: "vnd-13", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Parisian Charm #28", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 965000, oldPrice: 1274000, rating: 5, soldCount: 544, image: "assets/images/AGUI6457.JPG", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 17, rarity: "premium_rare", inStock: true },
    { id: "fl-029", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Parisian Charm #29", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1603000, rating: 4.7, soldCount: 561, image: "assets/images/AKGG4782.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-030", vendorId: "vnd-15", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Parisian Charm #30", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 737000, rating: 4.8, soldCount: 578, image: "assets/images/ALYN0242.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 19, rarity: "premium_rare", inStock: true },
    { id: "fl-031", vendorId: "vnd-01", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Vintage Style #31", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 295000, oldPrice: 354000, rating: 4.9, soldCount: 595, image: "assets/images/AMRO4083.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-032", vendorId: "vnd-02", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Vintage Style #32", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 195000, oldPrice: 236000, rating: 5, soldCount: 612, image: "assets/images/APVR7399.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-033", vendorId: "vnd-03", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Vintage Style #33", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 160000, oldPrice: 195000, rating: 4.7, soldCount: 629, image: "assets/images/ARXG0383.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 22, rarity: "common", inStock: true },
    { id: "fl-034", vendorId: "vnd-04", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Vintage Style #34", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 603000, rating: 4.8, soldCount: 646, image: "assets/images/AWRF2848.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-035", vendorId: "vnd-05", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Vintage Style #35", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1110000, rating: 4.9, soldCount: 663, image: "assets/images/BADA1113.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 24, rarity: "premium_rare", inStock: true },
    { id: "fl-036", vendorId: "vnd-06", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Royal Bloom #36", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 200000, oldPrice: 250000, rating: 5, soldCount: 680, image: "assets/images/BAZT0929.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: true, stock: 25, rarity: "common", inStock: true },
    { id: "fl-037", vendorId: "vnd-07", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Royal Bloom #37", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 230000, oldPrice: 290000, rating: 4.7, soldCount: 697, image: "assets/images/BBDH7262.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-038", vendorId: "vnd-08", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Royal Bloom #38", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 305000, oldPrice: 387000, rating: 4.8, soldCount: 714, image: "assets/images/BBKT1695.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-039", vendorId: "vnd-09", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Royal Bloom #39", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 832000, rating: 4.9, soldCount: 731, image: "assets/images/BELK4580.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-040", vendorId: "vnd-10", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Royal Bloom #40", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 393000, rating: 5, soldCount: 748, image: "assets/images/BENO5792.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 29, rarity: "common", inStock: true },
    { id: "fl-041", vendorId: "vnd-11", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Minimalist #41", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 320000, oldPrice: 416000, rating: 4.7, soldCount: 765, image: "assets/images/BFHZ2367.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-042", vendorId: "vnd-12", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Minimalist #42", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 265000, oldPrice: 347000, rating: 4.8, soldCount: 782, image: "assets/images/BHJL5754.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-043", vendorId: "vnd-13", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Minimalist #43", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 220000, oldPrice: 290000, rating: 4.9, soldCount: 799, image: "assets/images/BHKD4103.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: true, stock: 32, rarity: "common", inStock: true },
    { id: "fl-044", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Minimalist #44", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1144000, rating: 5, soldCount: 816, image: "assets/images/BLGT2628.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-045", vendorId: "vnd-15", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Minimalist #45", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 677000, rating: 4.7, soldCount: 833, image: "assets/images/BPTF1368.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-046", vendorId: "vnd-01", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Sweet Blossom #46", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 450000, oldPrice: 540000, rating: 4.8, soldCount: 850, image: "assets/images/BPWI7818.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 35, rarity: "premium_rare", inStock: true },
    { id: "fl-047", vendorId: "vnd-02", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Sweet Blossom #47", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 310000, oldPrice: 375000, rating: 4.9, soldCount: 867, image: "assets/images/BQYA0683.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 36, rarity: "imported_mid", inStock: true },
    { id: "fl-048", vendorId: "vnd-03", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Sweet Blossom #48", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 370000, oldPrice: 451000, rating: 5, soldCount: 884, image: "assets/images/BRXS9374.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-049", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Sweet Blossom #49", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1261000, rating: 4.7, soldCount: 901, image: "assets/images/BRZZ7239.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-050", vendorId: "vnd-05", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Sweet Blossom #50", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 391000, rating: 4.8, soldCount: 918, image: "assets/images/CAGZ0781.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-051", vendorId: "vnd-06", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Spring Breeze #51", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 350000, oldPrice: 438000, rating: 4.9, soldCount: 935, image: "assets/images/CAVO0512.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-052", vendorId: "vnd-07", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Spring Breeze #52", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 150000, oldPrice: 189000, rating: 5, soldCount: 952, image: "assets/images/CEEX5229.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-053", vendorId: "vnd-08", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Spring Breeze #53", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 750000, oldPrice: 953000, rating: 4.7, soldCount: 969, image: "assets/images/CESL5282.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-054", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Spring Breeze #54", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2387000, rating: 4.8, soldCount: 986, image: "assets/images/CHTQ7045.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-055", vendorId: "vnd-10", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Spring Breeze #55", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 658000, rating: 4.9, soldCount: 1003, image: "assets/images/CIXD2083.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-056", vendorId: "vnd-11", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Autumn Glow #56", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 435000, oldPrice: 566000, rating: 5, soldCount: 1020, image: "assets/images/CKTH1159.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-057", vendorId: "vnd-12", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Autumn Glow #57", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 135000, oldPrice: 177000, rating: 4.7, soldCount: 1037, image: "assets/images/CLEZ5724.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: true, stock: 21, rarity: "common", inStock: true },
    { id: "fl-058", vendorId: "vnd-13", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Autumn Glow #58", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 820000, oldPrice: 1082000, rating: 4.8, soldCount: 1054, image: "assets/images/CLQQ4472.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 22, rarity: "premium_rare", inStock: true },
    { id: "fl-059", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Autumn Glow #59", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 2042000, rating: 4.9, soldCount: 1071, image: "assets/images/COBO0673.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-060", vendorId: "vnd-15", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Autumn Glow #60", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 456000, rating: 5, soldCount: 1088, image: "assets/images/COBR6122.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 24, rarity: "common", inStock: true },
    { id: "fl-061", vendorId: "vnd-01", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Classic Romance #61", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 230000, oldPrice: 276000, rating: 4.7, soldCount: 1105, image: "assets/images/CQGS7753.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 25, rarity: "common", inStock: true },
    { id: "fl-062", vendorId: "vnd-02", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Classic Romance #62", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 265000, oldPrice: 321000, rating: 4.8, soldCount: 1122, image: "assets/images/CQKL3649.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-063", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Classic Romance #63", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 725000, oldPrice: 885000, rating: 4.9, soldCount: 1139, image: "assets/images/CRJU7269.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-064", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Classic Romance #64", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1482000, rating: 5, soldCount: 1156, image: "assets/images/CUDI5271.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-065", vendorId: "vnd-05", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Classic Romance #65", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 682000, rating: 4.7, soldCount: 1173, image: "assets/images/CWNO5367.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 29, rarity: "premium_rare", inStock: true },
    { id: "fl-066", vendorId: "vnd-06", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Noble Touch #66", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 605000, oldPrice: 756000, rating: 4.8, soldCount: 1190, image: "assets/images/CYWK4365.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 30, rarity: "premium_rare", inStock: true },
    { id: "fl-067", vendorId: "vnd-07", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Noble Touch #67", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 280000, oldPrice: 353000, rating: 4.9, soldCount: 1207, image: "assets/images/CZTD0910.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 31, rarity: "imported_mid", inStock: true },
    { id: "fl-068", vendorId: "vnd-08", title: "Bó Hoa Tím Thủy Chung Nghệ Thuật dayenthao_tim", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 320000, oldPrice: 406000, rating: 5, soldCount: 1224, image: "assets/images/dayenthao_tim.png", meaning: "Sắc tím mộng mơ thủy chung từ hoa cúc mẫu đơn và cát tường nhập khẩu, mang thông điệp yêu thương sâu sắc.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-069", vendorId: "vnd-09", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Noble Touch #69", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 627000, rating: 4.7, soldCount: 1241, image: "assets/images/DBOK4589.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-070", vendorId: "vnd-10", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Noble Touch #70", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1155000, rating: 4.8, soldCount: 1258, image: "assets/images/DBRW0076.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 34, rarity: "premium_rare", inStock: true },
    { id: "fl-071", vendorId: "vnd-11", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Fresh Cut #71", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 265000, oldPrice: 345000, rating: 4.9, soldCount: 1275, image: "assets/images/DCHR8564.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: true, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-072", vendorId: "vnd-12", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Fresh Cut #72", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 165000, oldPrice: 216000, rating: 5, soldCount: 1292, image: "assets/images/DDNW6093.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-073", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Fresh Cut #73", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 135000, oldPrice: 178000, rating: 4.7, soldCount: 1309, image: "assets/images/DEKX2504.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 37, rarity: "common", inStock: true },
    { id: "fl-074", vendorId: "vnd-14", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Fresh Cut #74", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 865000, rating: 4.8, soldCount: 1326, image: "assets/images/DGCR3401.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-075", vendorId: "vnd-15", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Fresh Cut #75", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 409000, rating: 4.9, soldCount: 1343, image: "assets/images/DHJR3078.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 39, rarity: "common", inStock: true },
    { id: "fl-076", vendorId: "vnd-01", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Nghệ Thuật #76", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 275000, oldPrice: 330000, rating: 5, soldCount: 1360, image: "assets/images/DKQU8329.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 15, rarity: "common", inStock: true },
    { id: "fl-077", vendorId: "vnd-02", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Nghệ Thuật #77", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 305000, oldPrice: 369000, rating: 4.7, soldCount: 1377, image: "assets/images/DLDL5051.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-078", vendorId: "vnd-03", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Nghệ Thuật #78", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 275000, oldPrice: 336000, rating: 4.8, soldCount: 1394, image: "assets/images/DNIT0640.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: true, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-079", vendorId: "vnd-04", title: "Bó Hoa Hồng Đỏ Rực Lửa Đam Mê do1", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 320000, oldPrice: 394000, rating: 4.9, soldCount: 1411, image: "assets/images/do1.jpg", meaning: "Đóa hoa đỏ thắm tượng trưng cho tình yêu mãnh liệt, nồng cháy và sự chân thành từ trái tim.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-080", vendorId: "vnd-05", title: "Bó Hoa Hồng Đỏ Rực Lửa Đam Mê do4", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 360000, oldPrice: 446000, rating: 5, soldCount: 1428, image: "assets/images/do4.jpg", meaning: "Đóa hoa đỏ thắm tượng trưng cho tình yêu mãnh liệt, nồng cháy và sự chân thành từ trái tim.", isFlashSale: false, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-081", vendorId: "vnd-06", title: "Bó Hoa Hồng Đỏ Rực Lửa Đam Mê DOHW2826", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 400000, oldPrice: 500000, rating: 4.7, soldCount: 1445, image: "assets/images/DOHW2826.WEBP", meaning: "Đóa hoa đỏ thắm tượng trưng cho tình yêu mãnh liệt, nồng cháy và sự chân thành từ trái tim.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-082", vendorId: "vnd-07", title: "Bó Hoa Hồng Đỏ Rực Lửa Đam Mê DOJA0037", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 440000, oldPrice: 554000, rating: 4.8, soldCount: 1462, image: "assets/images/DOJA0037.WEBP", meaning: "Đóa hoa đỏ thắm tượng trưng cho tình yêu mãnh liệt, nồng cháy và sự chân thành từ trái tim.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-083", vendorId: "vnd-08", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Thủ Đô Edition #83", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 295000, oldPrice: 375000, rating: 4.9, soldCount: 1479, image: "assets/images/DVNS1661.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 22, rarity: "common", inStock: true },
    { id: "fl-084", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Thủ Đô Edition #84", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1312000, rating: 5, soldCount: 1496, image: "assets/images/DWKK0886.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-085", vendorId: "vnd-10", title: "Bó Hoa Hồng Đỏ Rực Lửa Đam Mê EDOP7705", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 320000, oldPrice: 413000, rating: 4.7, soldCount: 1513, image: "assets/images/EDOP7705.WEBP", meaning: "Đóa hoa đỏ thắm tượng trưng cho tình yêu mãnh liệt, nồng cháy và sự chân thành từ trái tim.", isFlashSale: true, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-086", vendorId: "vnd-11", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Signature Collection #86", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 420000, oldPrice: 546000, rating: 4.8, soldCount: 1530, image: "assets/images/EFBN8437.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 25, rarity: "premium_rare", inStock: true },
    { id: "fl-087", vendorId: "vnd-12", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Signature Collection #87", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 280000, oldPrice: 367000, rating: 4.9, soldCount: 1547, image: "assets/images/EGNW1036.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-088", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Signature Collection #88", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 340000, oldPrice: 449000, rating: 5, soldCount: 1564, image: "assets/images/EICA9820.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-089", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Signature Collection #89", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2480000, rating: 4.7, soldCount: 1581, image: "assets/images/EIFI5656.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-090", vendorId: "vnd-15", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Signature Collection #90", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 683000, rating: 4.8, soldCount: 1598, image: "assets/images/EJCV7754.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-091", vendorId: "vnd-01", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Luxury Floral #91", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 425000, oldPrice: 510000, rating: 4.9, soldCount: 1615, image: "assets/images/EJGI9913.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-092", vendorId: "vnd-02", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Luxury Floral #92", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 135000, oldPrice: 163000, rating: 5, soldCount: 1632, image: "assets/images/EJUR6607.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: true, stock: 31, rarity: "common", inStock: true },
    { id: "fl-093", vendorId: "vnd-03", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Luxury Floral #93", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 720000, oldPrice: 878000, rating: 4.7, soldCount: 1649, image: "assets/images/ENBV7380.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-094", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Luxury Floral #94", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1888000, rating: 4.8, soldCount: 1666, image: "assets/images/EQOT7495.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-095", vendorId: "vnd-05", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Luxury Floral #95", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 422000, rating: 4.9, soldCount: 1683, image: "assets/images/ESVJ7871.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 34, rarity: "common", inStock: true },
    { id: "fl-096", vendorId: "vnd-06", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Hàn Quốc Mới #96", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 405000, oldPrice: 506000, rating: 5, soldCount: 1700, image: "assets/images/ETWW7828.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-097", vendorId: "vnd-07", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Hàn Quốc Mới #97", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 205000, oldPrice: 258000, rating: 4.7, soldCount: 1717, image: "assets/images/EVBF8373.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-098", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Hàn Quốc Mới #98", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 895000, oldPrice: 1137000, rating: 4.8, soldCount: 1734, image: "assets/images/EWWA2316.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 37, rarity: "premium_rare", inStock: true },
    { id: "fl-099", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Hàn Quốc Mới #99", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1542000, rating: 4.9, soldCount: 1751, image: "assets/images/EXFV4399.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-100", vendorId: "vnd-10", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Hàn Quốc Mới #100", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 710000, rating: 5, soldCount: 1768, image: "assets/images/EXHA7004.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 39, rarity: "premium_rare", inStock: true },
    { id: "fl-101", vendorId: "vnd-11", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Parisian Charm #101", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 200000, oldPrice: 260000, rating: 4.7, soldCount: 1785, image: "assets/images/EXSS0357.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 15, rarity: "common", inStock: true },
    { id: "fl-102", vendorId: "vnd-12", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Parisian Charm #102", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 235000, oldPrice: 308000, rating: 4.8, soldCount: 1802, image: "assets/images/FEYX1230.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-103", vendorId: "vnd-13", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Parisian Charm #103", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 695000, oldPrice: 917000, rating: 4.9, soldCount: 1819, image: "assets/images/FFWB5513.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-104", vendorId: "vnd-14", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Parisian Charm #104", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 652000, rating: 5, soldCount: 1836, image: "assets/images/FHNZ4210.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-105", vendorId: "vnd-15", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Parisian Charm #105", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1199000, rating: 4.7, soldCount: 1853, image: "assets/images/FITA8155.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 19, rarity: "premium_rare", inStock: true },
    { id: "fl-106", vendorId: "vnd-01", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Vintage Style #106", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 575000, oldPrice: 690000, rating: 4.8, soldCount: 1870, image: "assets/images/FIWE6437.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: true, stock: 20, rarity: "premium_rare", inStock: true },
    { id: "fl-107", vendorId: "vnd-02", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Vintage Style #107", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 250000, oldPrice: 303000, rating: 4.9, soldCount: 87, image: "assets/images/FJME7764.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-108", vendorId: "vnd-03", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Vintage Style #108", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 905000, oldPrice: 1104000, rating: 5, soldCount: 104, image: "assets/images/FJOA8787.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 22, rarity: "premium_rare", inStock: true },
    { id: "fl-109", vendorId: "vnd-04", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Vintage Style #109", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 800000, rating: 4.7, soldCount: 121, image: "assets/images/flower_1.png", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-110", vendorId: "vnd-05", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Vintage Style #110", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 378000, rating: 4.8, soldCount: 138, image: "assets/images/flower_2.png", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 24, rarity: "common", inStock: true },
    { id: "fl-111", vendorId: "vnd-06", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Royal Bloom #111", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 340000, oldPrice: 425000, rating: 4.9, soldCount: 155, image: "assets/images/flower_4.png", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-112", vendorId: "vnd-07", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Royal Bloom #112", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 240000, oldPrice: 302000, rating: 5, soldCount: 172, image: "assets/images/FLXW4463.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-113", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Royal Bloom #113", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 135000, oldPrice: 171000, rating: 4.7, soldCount: 189, image: "assets/images/FMZP6820.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: true, stock: 27, rarity: "common", inStock: true },
    { id: "fl-114", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Royal Bloom #114", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1101000, rating: 4.8, soldCount: 206, image: "assets/images/FNRY6664.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-115", vendorId: "vnd-10", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Royal Bloom #115", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 651000, rating: 4.9, soldCount: 223, image: "assets/images/FQZN1459.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-116", vendorId: "vnd-11", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Minimalist #116", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 245000, oldPrice: 319000, rating: 5, soldCount: 240, image: "assets/images/FRCX4437.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 30, rarity: "common", inStock: true },
    { id: "fl-117", vendorId: "vnd-12", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Minimalist #117", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 275000, oldPrice: 360000, rating: 4.7, soldCount: 257, image: "assets/images/FRID2745.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 31, rarity: "imported_mid", inStock: true },
    { id: "fl-118", vendorId: "vnd-13", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Minimalist #118", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 350000, oldPrice: 462000, rating: 4.8, soldCount: 274, image: "assets/images/FSOX9585.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-119", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Minimalist #119", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1363000, rating: 4.9, soldCount: 291, image: "assets/images/FUNG3708.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-120", vendorId: "vnd-15", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Minimalist #120", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 422000, rating: 5, soldCount: 308, image: "assets/images/FVCO8874.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-121", vendorId: "vnd-01", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Sweet Blossom #121", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 260000, oldPrice: 312000, rating: 4.7, soldCount: 325, image: "assets/images/FWGW2627.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-122", vendorId: "vnd-02", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Sweet Blossom #122", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 205000, oldPrice: 248000, rating: 4.8, soldCount: 342, image: "assets/images/FYML7960.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-123", vendorId: "vnd-03", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Sweet Blossom #123", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 265000, oldPrice: 323000, rating: 4.9, soldCount: 359, image: "assets/images/FZCI4659.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 37, rarity: "common", inStock: true },
    { id: "fl-124", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Sweet Blossom #124", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2294000, rating: 5, soldCount: 376, image: "assets/images/GACT3704.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-125", vendorId: "vnd-05", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Sweet Blossom #125", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 632000, rating: 4.7, soldCount: 393, image: "assets/images/GAJN4615.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-126", vendorId: "vnd-06", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Spring Breeze #126", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 495000, oldPrice: 619000, rating: 4.8, soldCount: 410, image: "assets/images/GCBG5214.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 15, rarity: "premium_rare", inStock: true },
    { id: "fl-127", vendorId: "vnd-07", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Spring Breeze #127", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 250000, oldPrice: 315000, rating: 4.9, soldCount: 427, image: "assets/images/GCBK6228.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: true, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-128", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Spring Breeze #128", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 310000, oldPrice: 394000, rating: 5, soldCount: 444, image: "assets/images/GCWZ6576.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-129", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Spring Breeze #129", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1965000, rating: 4.7, soldCount: 461, image: "assets/images/GDRN1684.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-130", vendorId: "vnd-10", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Spring Breeze #130", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 439000, rating: 4.8, soldCount: 478, image: "assets/images/GEEL8304.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 19, rarity: "common", inStock: true },
    { id: "fl-131", vendorId: "vnd-11", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Autumn Glow #131", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 395000, oldPrice: 514000, rating: 4.9, soldCount: 495, image: "assets/images/GEEN8970.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-132", vendorId: "vnd-12", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Autumn Glow #132", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 195000, oldPrice: 255000, rating: 5, soldCount: 512, image: "assets/images/GEHF1595.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-133", vendorId: "vnd-13", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Autumn Glow #133", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 795000, oldPrice: 1049000, rating: 4.7, soldCount: 529, image: "assets/images/GEMQ4491.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-134", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Autumn Glow #134", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1603000, rating: 4.8, soldCount: 546, image: "assets/images/GGYE2441.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-135", vendorId: "vnd-15", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Autumn Glow #135", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 737000, rating: 4.9, soldCount: 563, image: "assets/images/GIDT8824.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 24, rarity: "premium_rare", inStock: true },
    { id: "fl-136", vendorId: "vnd-01", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Classic Romance #136", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 375000, oldPrice: 450000, rating: 5, soldCount: 580, image: "assets/images/GJEZ3229.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-137", vendorId: "vnd-02", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Classic Romance #137", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 175000, oldPrice: 212000, rating: 4.7, soldCount: 597, image: "assets/images/GJZY3755.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-138", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Classic Romance #138", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 865000, oldPrice: 1055000, rating: 4.8, soldCount: 614, image: "assets/images/GLGU7932.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 27, rarity: "premium_rare", inStock: true },
    { id: "fl-139", vendorId: "vnd-04", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Classic Romance #139", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 603000, rating: 4.9, soldCount: 631, image: "assets/images/GNBK4478.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-140", vendorId: "vnd-05", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Classic Romance #140", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1110000, rating: 5, soldCount: 648, image: "assets/images/GNSE1239.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 29, rarity: "premium_rare", inStock: true },
    { id: "fl-141", vendorId: "vnd-06", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Noble Touch #141", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 170000, oldPrice: 213000, rating: 4.7, soldCount: 665, image: "assets/images/GOQX5599.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: true, stock: 30, rarity: "common", inStock: true },
    { id: "fl-142", vendorId: "vnd-07", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Noble Touch #142", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 205000, oldPrice: 258000, rating: 4.8, soldCount: 682, image: "assets/images/GOZH4454.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-143", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Noble Touch #143", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 665000, oldPrice: 845000, rating: 4.9, soldCount: 699, image: "assets/images/GPMM6835.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-144", vendorId: "vnd-09", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Noble Touch #144", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 832000, rating: 5, soldCount: 716, image: "assets/images/GSON6950.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-145", vendorId: "vnd-10", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Noble Touch #145", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 393000, rating: 4.7, soldCount: 733, image: "assets/images/GVGJ7652.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 34, rarity: "common", inStock: true },
    { id: "fl-146", vendorId: "vnd-11", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Fresh Cut #146", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 650000, oldPrice: 845000, rating: 4.8, soldCount: 750, image: "assets/images/GVXK6084.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 35, rarity: "premium_rare", inStock: true },
    { id: "fl-147", vendorId: "vnd-12", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Fresh Cut #147", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 325000, oldPrice: 426000, rating: 4.9, soldCount: 767, image: "assets/images/GVZB1191.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 36, rarity: "imported_mid", inStock: true },
    { id: "fl-148", vendorId: "vnd-13", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Fresh Cut #148", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 875000, oldPrice: 1155000, rating: 5, soldCount: 784, image: "assets/images/GXSO2442.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: true, stock: 37, rarity: "premium_rare", inStock: true },
    { id: "fl-149", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Fresh Cut #149", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1144000, rating: 4.7, soldCount: 801, image: "assets/images/HABU2994.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-150", vendorId: "vnd-15", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Fresh Cut #150", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 677000, rating: 4.8, soldCount: 818, image: "assets/images/HANQ2440.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-151", vendorId: "vnd-01", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Nghệ Thuật #151", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 310000, oldPrice: 372000, rating: 4.9, soldCount: 835, image: "assets/images/HAQU2404.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-152", vendorId: "vnd-02", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Nghệ Thuật #152", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 210000, oldPrice: 254000, rating: 5, soldCount: 852, image: "assets/images/HCBU5443.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-153", vendorId: "vnd-03", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Nghệ Thuật #153", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 175000, oldPrice: 214000, rating: 4.7, soldCount: 869, image: "assets/images/HJQL5990.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 17, rarity: "common", inStock: true },
    { id: "fl-154", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Nghệ Thuật #154", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1261000, rating: 4.8, soldCount: 886, image: "assets/images/HJVO1753.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-155", vendorId: "vnd-05", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Nghệ Thuật #155", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 391000, rating: 4.9, soldCount: 903, image: "assets/images/HKER1851.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-156", vendorId: "vnd-06", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Thủ Đô Edition #156", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 215000, oldPrice: 269000, rating: 5, soldCount: 920, image: "assets/images/HKWK6505.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 20, rarity: "common", inStock: true },
    { id: "fl-157", vendorId: "vnd-07", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Thủ Đô Edition #157", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 245000, oldPrice: 309000, rating: 4.7, soldCount: 937, image: "assets/images/HLGE5322.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-158", vendorId: "vnd-08", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Thủ Đô Edition #158", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 320000, oldPrice: 406000, rating: 4.8, soldCount: 954, image: "assets/images/HLZS4964.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-159", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Thủ Đô Edition #159", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2387000, rating: 4.9, soldCount: 971, image: "assets/images/IMG_1274.PNG", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-160", vendorId: "vnd-10", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Thủ Đô Edition #160", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 658000, rating: 5, soldCount: 988, image: "assets/images/IMG_1328.PNG", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-161", vendorId: "vnd-11", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Signature Collection #161", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 335000, oldPrice: 436000, rating: 4.7, soldCount: 1005, image: "assets/images/IMG_1329.PNG", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-162", vendorId: "vnd-12", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Signature Collection #162", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 175000, oldPrice: 229000, rating: 4.8, soldCount: 1022, image: "assets/images/IMG_1330.PNG", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: true, stock: 26, rarity: "common", inStock: true },
    { id: "fl-163", vendorId: "vnd-13", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Signature Collection #163", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 235000, oldPrice: 310000, rating: 4.9, soldCount: 1039, image: "assets/images/IMG_1331.PNG", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 27, rarity: "common", inStock: true },
    { id: "fl-164", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Signature Collection #164", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 2042000, rating: 5, soldCount: 1056, image: "assets/images/IMG_1332.PNG", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-165", vendorId: "vnd-15", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Signature Collection #165", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 456000, rating: 4.7, soldCount: 1073, image: "assets/images/IMG_1333.PNG", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 29, rarity: "common", inStock: true },
    { id: "fl-166", vendorId: "vnd-01", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Luxury Floral #166", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 465000, oldPrice: 558000, rating: 4.8, soldCount: 1090, image: "assets/images/IMG_1334.PNG", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 30, rarity: "premium_rare", inStock: true },
    { id: "fl-167", vendorId: "vnd-02", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Luxury Floral #167", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 325000, oldPrice: 393000, rating: 4.9, soldCount: 1107, image: "assets/images/IMG_1335.PNG", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 31, rarity: "imported_mid", inStock: true },
    { id: "fl-168", vendorId: "vnd-03", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Luxury Floral #168", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 385000, oldPrice: 470000, rating: 5, soldCount: 1124, image: "assets/images/IMG_1336.PNG", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-169", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Luxury Floral #169", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1482000, rating: 4.7, soldCount: 1141, image: "assets/images/IMG_1350.PNG", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-170", vendorId: "vnd-05", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Luxury Floral #170", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 682000, rating: 4.8, soldCount: 1158, image: "assets/images/IMG_1351.PNG", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 34, rarity: "premium_rare", inStock: true },
    { id: "fl-171", vendorId: "vnd-06", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Hàn Quốc Mới #171", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 365000, oldPrice: 456000, rating: 4.9, soldCount: 1175, image: "assets/images/IMG_1352.PNG", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-172", vendorId: "vnd-07", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Hàn Quốc Mới #172", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 165000, oldPrice: 208000, rating: 5, soldCount: 1192, image: "assets/images/IMG_1353.PNG", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-173", vendorId: "vnd-08", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Hàn Quốc Mới #173", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 765000, oldPrice: 972000, rating: 4.7, soldCount: 1209, image: "assets/images/IMG_1354.PNG", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-174", vendorId: "vnd-09", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Hàn Quốc Mới #174", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 627000, rating: 4.8, soldCount: 1226, image: "assets/images/IMG_1355.PNG", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-175", vendorId: "vnd-10", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Hàn Quốc Mới #175", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1155000, rating: 4.9, soldCount: 1243, image: "assets/images/IMG_1356.PNG", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 39, rarity: "premium_rare", inStock: true },
    { id: "fl-176", vendorId: "vnd-11", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Parisian Charm #176", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 345000, oldPrice: 449000, rating: 5, soldCount: 1260, image: "assets/images/IMG_1357.PNG", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: true, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-177", vendorId: "vnd-12", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Parisian Charm #177", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 145000, oldPrice: 190000, rating: 4.7, soldCount: 1277, image: "assets/images/IMG_1358.PNG", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-178", vendorId: "vnd-13", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Parisian Charm #178", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 835000, oldPrice: 1102000, rating: 4.8, soldCount: 1294, image: "assets/images/IMG_1359.PNG", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 17, rarity: "premium_rare", inStock: true },
    { id: "fl-179", vendorId: "vnd-14", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Parisian Charm #179", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 865000, rating: 4.9, soldCount: 1311, image: "assets/images/IMG_1360.PNG", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-180", vendorId: "vnd-15", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Parisian Charm #180", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 409000, rating: 5, soldCount: 1328, image: "assets/images/IMG_1368.PNG", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 19, rarity: "common", inStock: true },
    { id: "fl-181", vendorId: "vnd-01", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Vintage Style #181", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 245000, oldPrice: 294000, rating: 4.7, soldCount: 1345, image: "assets/images/IMG_1387.PNG", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 20, rarity: "common", inStock: true },
    { id: "fl-182", vendorId: "vnd-02", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Vintage Style #182", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 280000, oldPrice: 339000, rating: 4.8, soldCount: 1362, image: "assets/images/IMG_1447.PNG", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-183", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Vintage Style #183", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 635000, oldPrice: 775000, rating: 4.9, soldCount: 1379, image: "assets/images/IMG_1449.PNG", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: true, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-184", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Vintage Style #184", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1058000, rating: 5, soldCount: 1396, image: "assets/images/IMG_1555.PNG", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-185", vendorId: "vnd-05", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Vintage Style #185", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 626000, rating: 4.7, soldCount: 1413, image: "assets/images/IMG_1582.PNG", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-186", vendorId: "vnd-06", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Royal Bloom #186", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 620000, oldPrice: 775000, rating: 4.8, soldCount: 1430, image: "assets/images/IMG_1591.PNG", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 25, rarity: "premium_rare", inStock: true },
    { id: "fl-187", vendorId: "vnd-07", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Royal Bloom #187", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 295000, oldPrice: 372000, rating: 4.9, soldCount: 1447, image: "assets/images/IMG_E1228.JPG", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-188", vendorId: "vnd-08", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Royal Bloom #188", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 950000, oldPrice: 1207000, rating: 5, soldCount: 1464, image: "assets/images/IPIW0646.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 27, rarity: "premium_rare", inStock: true },
    { id: "fl-189", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Royal Bloom #189", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1312000, rating: 4.7, soldCount: 1481, image: "assets/images/IPNS4876.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-190", vendorId: "vnd-10", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Royal Bloom #190", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 406000, rating: 4.8, soldCount: 1498, image: "assets/images/IQDL2596.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-191", vendorId: "vnd-11", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Minimalist #191", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 280000, oldPrice: 364000, rating: 4.9, soldCount: 1515, image: "assets/images/ISKL4361.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-192", vendorId: "vnd-12", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Minimalist #192", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 180000, oldPrice: 236000, rating: 5, soldCount: 1532, image: "assets/images/ITFU6834.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-193", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Minimalist #193", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 145000, oldPrice: 191000, rating: 4.7, soldCount: 1549, image: "assets/images/ITJJ8451.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 32, rarity: "common", inStock: true },
    { id: "fl-194", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Minimalist #194", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2480000, rating: 4.8, soldCount: 1566, image: "assets/images/ITTB4995.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-195", vendorId: "vnd-15", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Minimalist #195", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 683000, rating: 4.9, soldCount: 1583, image: "assets/images/ITZU2040.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-196", vendorId: "vnd-01", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Sweet Blossom #196", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 290000, oldPrice: 348000, rating: 5, soldCount: 1600, image: "assets/images/IUGI0617.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 35, rarity: "common", inStock: true },
    { id: "fl-197", vendorId: "vnd-02", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Sweet Blossom #197", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 215000, oldPrice: 260000, rating: 4.7, soldCount: 1617, image: "assets/images/IUQW2646.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: true, stock: 36, rarity: "imported_mid", inStock: true },
    { id: "fl-198", vendorId: "vnd-03", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Sweet Blossom #198", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 290000, oldPrice: 354000, rating: 4.8, soldCount: 1634, image: "assets/images/IVJA9618.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-199", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Sweet Blossom #199", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1888000, rating: 4.9, soldCount: 1651, image: "assets/images/IVUF6664.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-200", vendorId: "vnd-05", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Sweet Blossom #200", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 422000, rating: 5, soldCount: 1668, image: "assets/images/IXLB9350.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 39, rarity: "common", inStock: true },
    { id: "fl-201", vendorId: "vnd-06", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Spring Breeze #201", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 305000, oldPrice: 381000, rating: 4.7, soldCount: 1685, image: "assets/images/IXPK7965.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-202", vendorId: "vnd-07", title: "Bó Hoa Hồng Đỏ Rực Lửa Đam Mê IYDO2455", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 440000, oldPrice: 554000, rating: 4.8, soldCount: 1702, image: "assets/images/IYDO2455.WEBP", meaning: "Đóa hoa đỏ thắm tượng trưng cho tình yêu mãnh liệt, nồng cháy và sự chân thành từ trái tim.", isFlashSale: false, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-203", vendorId: "vnd-08", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Spring Breeze #203", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 310000, oldPrice: 394000, rating: 4.9, soldCount: 1719, image: "assets/images/IYLI6211.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 17, rarity: "common", inStock: true },
    { id: "fl-204", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Spring Breeze #204", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1542000, rating: 5, soldCount: 1736, image: "assets/images/JAWA3938.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-205", vendorId: "vnd-10", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Spring Breeze #205", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 710000, rating: 4.7, soldCount: 1753, image: "assets/images/JDBI4696.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 19, rarity: "premium_rare", inStock: true },
    { id: "fl-206", vendorId: "vnd-11", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Autumn Glow #206", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 435000, oldPrice: 566000, rating: 4.8, soldCount: 1770, image: "assets/images/JDMJ0249.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 20, rarity: "premium_rare", inStock: true },
    { id: "fl-207", vendorId: "vnd-12", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Autumn Glow #207", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 295000, oldPrice: 386000, rating: 4.9, soldCount: 1787, image: "assets/images/JILQ2150.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-208", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Autumn Glow #208", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 355000, oldPrice: 469000, rating: 5, soldCount: 1804, image: "assets/images/JLRU0633.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-209", vendorId: "vnd-14", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Autumn Glow #209", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 652000, rating: 4.7, soldCount: 1821, image: "assets/images/JPST7315.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-210", vendorId: "vnd-15", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Autumn Glow #210", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1199000, rating: 4.8, soldCount: 1838, image: "assets/images/JSEL8433.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 24, rarity: "premium_rare", inStock: true },
    { id: "fl-211", vendorId: "vnd-01", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Classic Romance #211", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 335000, oldPrice: 402000, rating: 4.9, soldCount: 1855, image: "assets/images/JSQJ7194.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: true, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-212", vendorId: "vnd-02", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Classic Romance #212", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 135000, oldPrice: 163000, rating: 5, soldCount: 1872, image: "assets/images/JSTP2986.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-213", vendorId: "vnd-03", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Classic Romance #213", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 735000, oldPrice: 897000, rating: 4.7, soldCount: 89, image: "assets/images/JUFJ5438.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-214", vendorId: "vnd-04", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Classic Romance #214", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 800000, rating: 4.8, soldCount: 106, image: "assets/images/JYWL8701.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-215", vendorId: "vnd-05", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Classic Romance #215", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 378000, rating: 4.9, soldCount: 123, image: "assets/images/JZAC4153.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 29, rarity: "common", inStock: true },
    { id: "fl-216", vendorId: "vnd-06", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Noble Touch #216", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 420000, oldPrice: 525000, rating: 5, soldCount: 140, image: "assets/images/KBDP2195.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-217", vendorId: "vnd-07", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Noble Touch #217", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 220000, oldPrice: 277000, rating: 4.7, soldCount: 157, image: "assets/images/KCTC0398.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-218", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Noble Touch #218", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 805000, oldPrice: 1022000, rating: 4.8, soldCount: 174, image: "assets/images/KIJG6746.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: true, stock: 32, rarity: "premium_rare", inStock: true },
    { id: "fl-219", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Noble Touch #219", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1101000, rating: 4.9, soldCount: 191, image: "assets/images/KJEU6172.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-220", vendorId: "vnd-10", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Noble Touch #220", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 651000, rating: 5, soldCount: 208, image: "assets/images/KJYR2922.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-221", vendorId: "vnd-11", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Fresh Cut #221", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 215000, oldPrice: 280000, rating: 4.7, soldCount: 225, image: "assets/images/KKTG5107.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 35, rarity: "common", inStock: true },
    { id: "fl-222", vendorId: "vnd-12", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Fresh Cut #222", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 250000, oldPrice: 328000, rating: 4.8, soldCount: 242, image: "assets/images/KKTR1055.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-223", vendorId: "vnd-13", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Fresh Cut #223", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 710000, oldPrice: 937000, rating: 4.9, soldCount: 259, image: "assets/images/KLSR2106.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-224", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Fresh Cut #224", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1363000, rating: 5, soldCount: 276, image: "assets/images/KMTF4170.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-225", vendorId: "vnd-15", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Fresh Cut #225", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 422000, rating: 4.7, soldCount: 293, image: "assets/images/KNXN7416.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-226", vendorId: "vnd-01", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Nghệ Thuật #226", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 590000, oldPrice: 708000, rating: 4.8, soldCount: 310, image: "assets/images/KOTA6511.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 15, rarity: "premium_rare", inStock: true },
    { id: "fl-227", vendorId: "vnd-02", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Nghệ Thuật #227", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 265000, oldPrice: 321000, rating: 4.9, soldCount: 327, image: "assets/images/KQPW1870.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-228", vendorId: "vnd-03", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Nghệ Thuật #228", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 920000, oldPrice: 1122000, rating: 5, soldCount: 344, image: "assets/images/KRHP0316.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 17, rarity: "premium_rare", inStock: true },
    { id: "fl-229", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Nghệ Thuật #229", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2294000, rating: 4.7, soldCount: 361, image: "assets/images/KTIJ4885.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-230", vendorId: "vnd-05", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Nghệ Thuật #230", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 632000, rating: 4.8, soldCount: 378, image: "assets/images/KUBB4330.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-231", vendorId: "vnd-06", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Thủ Đô Edition #231", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 355000, oldPrice: 444000, rating: 4.9, soldCount: 395, image: "assets/images/KUUO0155.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-232", vendorId: "vnd-07", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Thủ Đô Edition #232", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 150000, oldPrice: 189000, rating: 5, soldCount: 412, image: "assets/images/KXVC6829.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: true, stock: 21, rarity: "common", inStock: true },
    { id: "fl-233", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Thủ Đô Edition #233", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 135000, oldPrice: 171000, rating: 4.7, soldCount: 429, image: "assets/images/LCTN2577.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 22, rarity: "common", inStock: true },
    { id: "fl-234", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Thủ Đô Edition #234", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1965000, rating: 4.8, soldCount: 446, image: "assets/images/LEBX6169.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-235", vendorId: "vnd-10", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Thủ Đô Edition #235", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 439000, rating: 4.9, soldCount: 463, image: "assets/images/LEEO3651.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 24, rarity: "common", inStock: true },
    { id: "fl-236", vendorId: "vnd-11", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Signature Collection #236", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 260000, oldPrice: 338000, rating: 5, soldCount: 480, image: "assets/images/LELZ7253.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 25, rarity: "common", inStock: true },
    { id: "fl-237", vendorId: "vnd-12", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Signature Collection #237", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 290000, oldPrice: 380000, rating: 4.7, soldCount: 497, image: "assets/images/LEUB8938.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-238", vendorId: "vnd-13", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Signature Collection #238", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 365000, oldPrice: 482000, rating: 4.8, soldCount: 514, image: "assets/images/LEUG4291.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-239", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Signature Collection #239", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1603000, rating: 4.9, soldCount: 531, image: "assets/images/LFYU8641.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-240", vendorId: "vnd-15", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Signature Collection #240", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 737000, rating: 5, soldCount: 548, image: "assets/images/LINO4901.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 29, rarity: "premium_rare", inStock: true },
    { id: "fl-241", vendorId: "vnd-01", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Luxury Floral #241", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 275000, oldPrice: 330000, rating: 4.7, soldCount: 565, image: "assets/images/LITV0044.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-242", vendorId: "vnd-02", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Luxury Floral #242", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 220000, oldPrice: 266000, rating: 4.8, soldCount: 582, image: "assets/images/LJKR5622.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-243", vendorId: "vnd-03", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Luxury Floral #243", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 280000, oldPrice: 342000, rating: 4.9, soldCount: 599, image: "assets/images/LNZP8004.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 32, rarity: "common", inStock: true },
    { id: "fl-244", vendorId: "vnd-04", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Luxury Floral #244", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 603000, rating: 5, soldCount: 616, image: "assets/images/loaihiem.jpg", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-245", vendorId: "vnd-05", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Luxury Floral #245", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1110000, rating: 4.7, soldCount: 633, image: "assets/images/LODV3252.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 34, rarity: "premium_rare", inStock: true },
    { id: "fl-246", vendorId: "vnd-06", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Hàn Quốc Mới #246", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 405000, oldPrice: 506000, rating: 4.8, soldCount: 650, image: "assets/images/LPEY8538.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: true, stock: 35, rarity: "premium_rare", inStock: true },
    { id: "fl-247", vendorId: "vnd-07", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Hàn Quốc Mới #247", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 265000, oldPrice: 334000, rating: 4.9, soldCount: 667, image: "assets/images/LRGD4512.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 36, rarity: "imported_mid", inStock: true },
    { id: "fl-248", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Hàn Quốc Mới #248", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 325000, oldPrice: 413000, rating: 5, soldCount: 684, image: "assets/images/LSOJ9204.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-249", vendorId: "vnd-09", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Hàn Quốc Mới #249", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 832000, rating: 4.7, soldCount: 701, image: "assets/images/LSZL5156.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-250", vendorId: "vnd-10", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Hàn Quốc Mới #250", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 393000, rating: 4.8, soldCount: 718, image: "assets/images/LUNQ4907.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 39, rarity: "common", inStock: true },
    { id: "fl-251", vendorId: "vnd-11", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Parisian Charm #251", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 410000, oldPrice: 533000, rating: 4.9, soldCount: 735, image: "assets/images/LUVX5147.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-252", vendorId: "vnd-12", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Parisian Charm #252", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 210000, oldPrice: 275000, rating: 5, soldCount: 752, image: "assets/images/LWRJ7771.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-253", vendorId: "vnd-13", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Parisian Charm #253", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 705000, oldPrice: 931000, rating: 4.7, soldCount: 769, image: "assets/images/LWWU4556.JPG", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: true, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-254", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Parisian Charm #254", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1144000, rating: 4.8, soldCount: 786, image: "assets/images/LZDV4516.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-255", vendorId: "vnd-15", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Parisian Charm #255", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 677000, rating: 4.9, soldCount: 803, image: "assets/images/LZYP2166.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-256", vendorId: "vnd-01", title: "Bó Hoa Tím Thủy Chung Nghệ Thuật maudon_tim", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 260000, oldPrice: 312000, rating: 5, soldCount: 820, image: "assets/images/maudon_tim.png", meaning: "Sắc tím mộng mơ thủy chung từ hoa cúc mẫu đơn và cát tường nhập khẩu, mang thông điệp yêu thương sâu sắc.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-257", vendorId: "vnd-02", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Vintage Style #257", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 190000, oldPrice: 230000, rating: 4.7, soldCount: 837, image: "assets/images/MBPM2147.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-258", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Vintage Style #258", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 880000, oldPrice: 1074000, rating: 4.8, soldCount: 854, image: "assets/images/MBWR3171.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 22, rarity: "premium_rare", inStock: true },
    { id: "fl-259", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Vintage Style #259", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1261000, rating: 4.9, soldCount: 871, image: "assets/images/MEPL5822.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-260", vendorId: "vnd-05", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Vintage Style #260", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 391000, rating: 5, soldCount: 888, image: "assets/images/MFDF4996.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-261", vendorId: "vnd-06", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Royal Bloom #261", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 185000, oldPrice: 231000, rating: 4.7, soldCount: 905, image: "assets/images/MGUO9307.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 25, rarity: "common", inStock: true },
    { id: "fl-262", vendorId: "vnd-07", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Royal Bloom #262", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 220000, oldPrice: 277000, rating: 4.8, soldCount: 922, image: "assets/images/MHXH7678.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-263", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Royal Bloom #263", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 680000, oldPrice: 864000, rating: 4.9, soldCount: 939, image: "assets/images/MKZT2155.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-264", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Royal Bloom #264", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2387000, rating: 5, soldCount: 956, image: "assets/images/MXGT5914.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-265", vendorId: "vnd-10", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Royal Bloom #265", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 658000, rating: 4.7, soldCount: 973, image: "assets/images/MYDA9678.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-266", vendorId: "vnd-11", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Minimalist #266", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 665000, oldPrice: 865000, rating: 4.8, soldCount: 990, image: "assets/images/MYDX0843.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 30, rarity: "premium_rare", inStock: true },
    { id: "fl-267", vendorId: "vnd-12", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Minimalist #267", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 235000, oldPrice: 308000, rating: 4.9, soldCount: 1007, image: "assets/images/MYVF0197.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: true, stock: 31, rarity: "imported_mid", inStock: true },
    { id: "fl-268", vendorId: "vnd-13", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Minimalist #268", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 890000, oldPrice: 1175000, rating: 5, soldCount: 1024, image: "assets/images/NBWX0859.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 32, rarity: "premium_rare", inStock: true },
    { id: "fl-269", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Minimalist #269", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 2042000, rating: 4.7, soldCount: 1041, image: "assets/images/NCOO2127.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-270", vendorId: "vnd-15", title: "Bó Hoa Trắng Tinh Khôi Thuần Khiết ngusac_trang", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 370000, oldPrice: 496000, rating: 4.8, soldCount: 1058, image: "assets/images/ngusac_trang.png", meaning: "Vẻ đẹp tinh khôi, thanh thuần của hoa tươi cánh trắng mang lại sự an yên và thanh lịch.", isFlashSale: false, stock: 34, rarity: "common", inStock: true },
    { id: "fl-271", vendorId: "vnd-01", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Sweet Blossom #271", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 325000, oldPrice: 390000, rating: 4.9, soldCount: 1075, image: "assets/images/NIBE1757.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-272", vendorId: "vnd-02", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Sweet Blossom #272", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 225000, oldPrice: 272000, rating: 5, soldCount: 1092, image: "assets/images/NKSK0365.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-273", vendorId: "vnd-03", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Sweet Blossom #273", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 190000, oldPrice: 232000, rating: 4.7, soldCount: 1109, image: "assets/images/NLIH8271.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 37, rarity: "common", inStock: true },
    { id: "fl-274", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Sweet Blossom #274", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1482000, rating: 4.8, soldCount: 1126, image: "assets/images/NLUM2413.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-275", vendorId: "vnd-05", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Sweet Blossom #275", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 682000, rating: 4.9, soldCount: 1143, image: "assets/images/NMHK0822.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 39, rarity: "premium_rare", inStock: true },
    { id: "fl-276", vendorId: "vnd-06", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Spring Breeze #276", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 230000, oldPrice: 288000, rating: 5, soldCount: 1160, image: "assets/images/NMKZ6052.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 15, rarity: "common", inStock: true },
    { id: "fl-277", vendorId: "vnd-07", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Spring Breeze #277", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 260000, oldPrice: 328000, rating: 4.7, soldCount: 1177, image: "assets/images/NMNE8569.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-278", vendorId: "vnd-08", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Spring Breeze #278", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 335000, oldPrice: 425000, rating: 4.8, soldCount: 1194, image: "assets/images/NNFE2105.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-279", vendorId: "vnd-09", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Spring Breeze #279", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 627000, rating: 4.9, soldCount: 1211, image: "assets/images/NOVN3893.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-280", vendorId: "vnd-10", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Spring Breeze #280", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1155000, rating: 5, soldCount: 1228, image: "assets/images/NPLF5110.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 19, rarity: "premium_rare", inStock: true },
    { id: "fl-281", vendorId: "vnd-11", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Autumn Glow #281", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 245000, oldPrice: 319000, rating: 4.7, soldCount: 1245, image: "assets/images/NPQI3603.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: true, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-282", vendorId: "vnd-12", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Autumn Glow #282", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 190000, oldPrice: 249000, rating: 4.8, soldCount: 1262, image: "assets/images/NQQT7174.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-283", vendorId: "vnd-13", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Autumn Glow #283", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 250000, oldPrice: 330000, rating: 4.9, soldCount: 1279, image: "assets/images/NRKB9294.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 22, rarity: "common", inStock: true },
    { id: "fl-284", vendorId: "vnd-14", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Autumn Glow #284", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 865000, rating: 5, soldCount: 1296, image: "assets/images/NSWQ2367.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-285", vendorId: "vnd-15", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Autumn Glow #285", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 409000, rating: 4.7, soldCount: 1313, image: "assets/images/NTEB3800.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 24, rarity: "common", inStock: true },
    { id: "fl-286", vendorId: "vnd-01", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Classic Romance #286", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 480000, oldPrice: 576000, rating: 4.8, soldCount: 1330, image: "assets/images/NTYN7601.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 25, rarity: "premium_rare", inStock: true },
    { id: "fl-287", vendorId: "vnd-02", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Classic Romance #287", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 340000, oldPrice: 411000, rating: 4.9, soldCount: 1347, image: "assets/images/NUSN5721.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-288", vendorId: "vnd-03", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Classic Romance #288", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 295000, oldPrice: 360000, rating: 5, soldCount: 1364, image: "assets/images/NWKF4991.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: true, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-289", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Classic Romance #289", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1058000, rating: 4.7, soldCount: 1381, image: "assets/images/NZGI8871.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-290", vendorId: "vnd-05", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Classic Romance #290", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 626000, rating: 4.8, soldCount: 1398, image: "assets/images/OAEV1395.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-291", vendorId: "vnd-06", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Noble Touch #291", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 380000, oldPrice: 475000, rating: 4.9, soldCount: 1415, image: "assets/images/OBDI5355.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-292", vendorId: "vnd-07", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Noble Touch #292", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 180000, oldPrice: 227000, rating: 5, soldCount: 1432, image: "assets/images/ODIY9541.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-293", vendorId: "vnd-08", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Noble Touch #293", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 780000, oldPrice: 991000, rating: 4.7, soldCount: 1449, image: "assets/images/ODXX7075.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-294", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Noble Touch #294", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1312000, rating: 4.8, soldCount: 1466, image: "assets/images/ODZI8160.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-295", vendorId: "vnd-10", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Noble Touch #295", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 406000, rating: 4.9, soldCount: 1483, image: "assets/images/OJIG8726.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-296", vendorId: "vnd-11", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Fresh Cut #296", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 360000, oldPrice: 468000, rating: 5, soldCount: 1500, image: "assets/images/OLCG6992.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-297", vendorId: "vnd-12", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Fresh Cut #297", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 160000, oldPrice: 210000, rating: 4.7, soldCount: 1517, image: "assets/images/OSKM8935.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-298", vendorId: "vnd-13", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Fresh Cut #298", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 850000, oldPrice: 1122000, rating: 4.8, soldCount: 1534, image: "assets/images/OTBX2254.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 37, rarity: "premium_rare", inStock: true },
    { id: "fl-299", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Fresh Cut #299", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2480000, rating: 4.9, soldCount: 1551, image: "assets/images/OTEN4935.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-300", vendorId: "vnd-15", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Fresh Cut #300", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 683000, rating: 5, soldCount: 1568, image: "assets/images/OUBR0823.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-301", vendorId: "vnd-01", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Nghệ Thuật #301", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 260000, oldPrice: 312000, rating: 4.7, soldCount: 1585, image: "assets/images/OVEG8829.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 15, rarity: "common", inStock: true },
    { id: "fl-302", vendorId: "vnd-02", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Nghệ Thuật #302", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 190000, oldPrice: 230000, rating: 4.8, soldCount: 1602, image: "assets/images/OWOT2176.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: true, stock: 16, rarity: "common", inStock: true },
    { id: "fl-303", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Nghệ Thuật #303", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 650000, oldPrice: 793000, rating: 4.9, soldCount: 1619, image: "assets/images/OXHC9905.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-304", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Nghệ Thuật #304", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1888000, rating: 5, soldCount: 1636, image: "assets/images/OYGA9398.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-305", vendorId: "vnd-05", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Nghệ Thuật #305", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 422000, rating: 4.7, soldCount: 1653, image: "assets/images/OYNB9649.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 19, rarity: "common", inStock: true },
    { id: "fl-306", vendorId: "vnd-06", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Thủ Đô Edition #306", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 635000, oldPrice: 794000, rating: 4.8, soldCount: 1670, image: "assets/images/PBEZ4578.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 20, rarity: "premium_rare", inStock: true },
    { id: "fl-307", vendorId: "vnd-07", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Thủ Đô Edition #307", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 310000, oldPrice: 391000, rating: 4.9, soldCount: 1687, image: "assets/images/PCEO1183.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-308", vendorId: "vnd-08", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Thủ Đô Edition #308", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 965000, oldPrice: 1226000, rating: 5, soldCount: 1704, image: "assets/images/PCOW2347.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 22, rarity: "premium_rare", inStock: true },
    { id: "fl-309", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Thủ Đô Edition #309", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1542000, rating: 4.7, soldCount: 1721, image: "assets/images/PCOZ7622.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-310", vendorId: "vnd-10", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Thủ Đô Edition #310", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 710000, rating: 4.8, soldCount: 1738, image: "assets/images/PDFQ2569.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 24, rarity: "premium_rare", inStock: true },
    { id: "fl-311", vendorId: "vnd-11", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Signature Collection #311", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 295000, oldPrice: 384000, rating: 4.9, soldCount: 1755, image: "assets/images/PDHO3917.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-312", vendorId: "vnd-12", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Signature Collection #312", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 195000, oldPrice: 255000, rating: 5, soldCount: 1772, image: "assets/images/PEPJ8061.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-313", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Signature Collection #313", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 160000, oldPrice: 211000, rating: 4.7, soldCount: 1789, image: "assets/images/PFIO7768.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 27, rarity: "common", inStock: true },
    { id: "fl-314", vendorId: "vnd-14", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Signature Collection #314", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 652000, rating: 4.8, soldCount: 1806, image: "assets/images/PFQM2186.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-315", vendorId: "vnd-15", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Signature Collection #315", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1199000, rating: 4.9, soldCount: 1823, image: "assets/images/PFUN4426.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 29, rarity: "premium_rare", inStock: true },
    { id: "fl-316", vendorId: "vnd-01", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Luxury Floral #316", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 200000, oldPrice: 240000, rating: 5, soldCount: 1840, image: "assets/images/PGAI0391.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: true, stock: 30, rarity: "common", inStock: true },
    { id: "fl-317", vendorId: "vnd-02", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Luxury Floral #317", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 230000, oldPrice: 278000, rating: 4.7, soldCount: 1857, image: "assets/images/PHSX2936.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 31, rarity: "imported_mid", inStock: true },
    { id: "fl-318", vendorId: "vnd-03", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Luxury Floral #318", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 305000, oldPrice: 372000, rating: 4.8, soldCount: 1874, image: "assets/images/PIJH1946.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-319", vendorId: "vnd-04", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Luxury Floral #319", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 800000, rating: 4.9, soldCount: 91, image: "assets/images/PJTE0928.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-320", vendorId: "vnd-05", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Luxury Floral #320", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 378000, rating: 5, soldCount: 108, image: "assets/images/PKEF4353.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 34, rarity: "common", inStock: true },
    { id: "fl-321", vendorId: "vnd-06", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Hàn Quốc Mới #321", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 320000, oldPrice: 400000, rating: 4.7, soldCount: 125, image: "assets/images/PKJH2250.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-322", vendorId: "vnd-07", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Hàn Quốc Mới #322", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 265000, oldPrice: 334000, rating: 4.8, soldCount: 142, image: "assets/images/PLGC3184.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-323", vendorId: "vnd-08", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Hàn Quốc Mới #323", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 220000, oldPrice: 279000, rating: 4.9, soldCount: 159, image: "assets/images/PLID5423.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: true, stock: 37, rarity: "common", inStock: true },
    { id: "fl-324", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Hàn Quốc Mới #324", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1101000, rating: 5, soldCount: 176, image: "assets/images/PNCI0823.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-325", vendorId: "vnd-10", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Hàn Quốc Mới #325", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 651000, rating: 4.7, soldCount: 193, image: "assets/images/POBT5579.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-326", vendorId: "vnd-11", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Parisian Charm #326", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 450000, oldPrice: 585000, rating: 4.8, soldCount: 210, image: "assets/images/PODA4759.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 15, rarity: "premium_rare", inStock: true },
    { id: "fl-327", vendorId: "vnd-12", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Parisian Charm #327", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 310000, oldPrice: 406000, rating: 4.9, soldCount: 227, image: "assets/images/POXO4002.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-328", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Parisian Charm #328", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 370000, oldPrice: 488000, rating: 5, soldCount: 244, image: "assets/images/PQPB6740.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-329", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Parisian Charm #329", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1363000, rating: 4.7, soldCount: 261, image: "assets/images/PRDA7005.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-330", vendorId: "vnd-15", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Parisian Charm #330", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 422000, rating: 4.8, soldCount: 278, image: "assets/images/PSRW1792.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-331", vendorId: "vnd-01", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Vintage Style #331", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 350000, oldPrice: 420000, rating: 4.9, soldCount: 295, image: "assets/images/PTMY7176.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-332", vendorId: "vnd-02", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Vintage Style #332", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 150000, oldPrice: 182000, rating: 5, soldCount: 312, image: "assets/images/PWSL5131.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-333", vendorId: "vnd-03", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Vintage Style #333", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 750000, oldPrice: 915000, rating: 4.7, soldCount: 329, image: "assets/images/QAIE7805.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-334", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Vintage Style #334", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2294000, rating: 4.8, soldCount: 346, image: "assets/images/QAVP4256.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-335", vendorId: "vnd-05", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Vintage Style #335", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 632000, rating: 4.9, soldCount: 363, image: "assets/images/QBMC1408.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-336", vendorId: "vnd-06", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Royal Bloom #336", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 435000, oldPrice: 544000, rating: 5, soldCount: 380, image: "assets/images/QBWK8565.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-337", vendorId: "vnd-07", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Royal Bloom #337", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 135000, oldPrice: 170000, rating: 4.7, soldCount: 397, image: "assets/images/QCWM2390.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: true, stock: 26, rarity: "common", inStock: true },
    { id: "fl-338", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Royal Bloom #338", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 820000, oldPrice: 1041000, rating: 4.8, soldCount: 414, image: "assets/images/QEGS1016.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 27, rarity: "premium_rare", inStock: true },
    { id: "fl-339", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Royal Bloom #339", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1965000, rating: 4.9, soldCount: 431, image: "assets/images/QEYB4022.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-340", vendorId: "vnd-10", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Royal Bloom #340", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 439000, rating: 5, soldCount: 448, image: "assets/images/QFPU3504.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 29, rarity: "common", inStock: true },
    { id: "fl-341", vendorId: "vnd-11", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Minimalist #341", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 230000, oldPrice: 299000, rating: 4.7, soldCount: 465, image: "assets/images/QFXY1776.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 30, rarity: "common", inStock: true },
    { id: "fl-342", vendorId: "vnd-12", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Minimalist #342", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 265000, oldPrice: 347000, rating: 4.8, soldCount: 482, image: "assets/images/QICT8880.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-343", vendorId: "vnd-13", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Minimalist #343", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 725000, oldPrice: 957000, rating: 4.9, soldCount: 499, image: "assets/images/QIOT0889.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-344", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Minimalist #344", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1603000, rating: 5, soldCount: 516, image: "assets/images/QKVA1539.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-345", vendorId: "vnd-15", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Minimalist #345", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 737000, rating: 4.7, soldCount: 533, image: "assets/images/QMHS8348.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 34, rarity: "premium_rare", inStock: true },
    { id: "fl-346", vendorId: "vnd-01", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Sweet Blossom #346", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 605000, oldPrice: 726000, rating: 4.8, soldCount: 550, image: "assets/images/QRXE8658.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 35, rarity: "premium_rare", inStock: true },
    { id: "fl-347", vendorId: "vnd-02", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Sweet Blossom #347", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 280000, oldPrice: 339000, rating: 4.9, soldCount: 567, image: "assets/images/QUBG2203.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 36, rarity: "imported_mid", inStock: true },
    { id: "fl-348", vendorId: "vnd-03", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Sweet Blossom #348", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 935000, oldPrice: 1141000, rating: 5, soldCount: 584, image: "assets/images/QUSY8382.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 37, rarity: "premium_rare", inStock: true },
    { id: "fl-349", vendorId: "vnd-04", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Sweet Blossom #349", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 603000, rating: 4.7, soldCount: 601, image: "assets/images/QWEO7827.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-350", vendorId: "vnd-05", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Sweet Blossom #350", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1110000, rating: 4.8, soldCount: 618, image: "assets/images/QWLW5731.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 39, rarity: "premium_rare", inStock: true },
    { id: "fl-351", vendorId: "vnd-06", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Spring Breeze #351", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 265000, oldPrice: 331000, rating: 4.9, soldCount: 635, image: "assets/images/QZJN0731.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: true, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-352", vendorId: "vnd-07", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Spring Breeze #352", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 165000, oldPrice: 208000, rating: 5, soldCount: 652, image: "assets/images/RACE4352.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-353", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Spring Breeze #353", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 135000, oldPrice: 171000, rating: 4.7, soldCount: 669, image: "assets/images/RANA8096.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 17, rarity: "common", inStock: true },
    { id: "fl-354", vendorId: "vnd-09", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Spring Breeze #354", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 832000, rating: 4.8, soldCount: 686, image: "assets/images/RCBT7941.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-355", vendorId: "vnd-10", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Spring Breeze #355", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 393000, rating: 4.9, soldCount: 703, image: "assets/images/RDFP3904.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 19, rarity: "common", inStock: true },
    { id: "fl-356", vendorId: "vnd-11", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Autumn Glow #356", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 275000, oldPrice: 358000, rating: 5, soldCount: 720, image: "assets/images/RGAX0797.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 20, rarity: "common", inStock: true },
    { id: "fl-357", vendorId: "vnd-12", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Autumn Glow #357", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 305000, oldPrice: 400000, rating: 4.7, soldCount: 737, image: "assets/images/RGYF2709.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-358", vendorId: "vnd-13", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Autumn Glow #358", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 275000, oldPrice: 363000, rating: 4.8, soldCount: 754, image: "assets/images/RIFF2584.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: true, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-359", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Autumn Glow #359", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1144000, rating: 4.9, soldCount: 771, image: "assets/images/RIGX5785.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-360", vendorId: "vnd-15", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Autumn Glow #360", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 677000, rating: 5, soldCount: 788, image: "assets/images/RIZD0985.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-361", vendorId: "vnd-01", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Classic Romance #361", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 290000, oldPrice: 348000, rating: 4.7, soldCount: 805, image: "assets/images/RJFW6212.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-362", vendorId: "vnd-02", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Classic Romance #362", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 235000, oldPrice: 284000, rating: 4.8, soldCount: 822, image: "assets/images/RJUS2186.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-363", vendorId: "vnd-03", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Classic Romance #363", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 295000, oldPrice: 360000, rating: 4.9, soldCount: 839, image: "assets/images/RJWN5325.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 27, rarity: "common", inStock: true },
    { id: "fl-364", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Classic Romance #364", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1261000, rating: 5, soldCount: 856, image: "assets/images/RKFQ2644.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-365", vendorId: "vnd-05", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Classic Romance #365", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 391000, rating: 4.7, soldCount: 873, image: "assets/images/RMHK0955.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-366", vendorId: "vnd-06", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Noble Touch #366", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 420000, oldPrice: 525000, rating: 4.8, soldCount: 890, image: "assets/images/RNCL1829.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 30, rarity: "premium_rare", inStock: true },
    { id: "fl-367", vendorId: "vnd-07", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Noble Touch #367", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 280000, oldPrice: 353000, rating: 4.9, soldCount: 907, image: "assets/images/RORV5413.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 31, rarity: "imported_mid", inStock: true },
    { id: "fl-368", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Noble Touch #368", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 340000, oldPrice: 432000, rating: 5, soldCount: 924, image: "assets/images/RPBL9285.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-369", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Noble Touch #369", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2387000, rating: 4.7, soldCount: 941, image: "assets/images/RRXU5949.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-370", vendorId: "vnd-10", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Noble Touch #370", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 658000, rating: 4.8, soldCount: 958, image: "assets/images/RVCF7801.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-371", vendorId: "vnd-11", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Fresh Cut #371", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 425000, oldPrice: 553000, rating: 4.9, soldCount: 975, image: "assets/images/RVTG7116.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-372", vendorId: "vnd-12", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Fresh Cut #372", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 135000, oldPrice: 177000, rating: 5, soldCount: 992, image: "assets/images/RVXV2482.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: true, stock: 36, rarity: "common", inStock: true },
    { id: "fl-373", vendorId: "vnd-13", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Fresh Cut #373", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 720000, oldPrice: 950000, rating: 4.7, soldCount: 1009, image: "assets/images/RWGF4944.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-374", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Fresh Cut #374", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 2042000, rating: 4.8, soldCount: 1026, image: "assets/images/RYCU8304.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-375", vendorId: "vnd-15", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Fresh Cut #375", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 456000, rating: 4.9, soldCount: 1043, image: "assets/images/RZCT8256.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 39, rarity: "common", inStock: true },
    { id: "fl-376", vendorId: "vnd-01", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Nghệ Thuật #376", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 405000, oldPrice: 486000, rating: 5, soldCount: 1060, image: "assets/images/SAJB7100.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-377", vendorId: "vnd-02", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Nghệ Thuật #377", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 205000, oldPrice: 248000, rating: 4.7, soldCount: 1077, image: "assets/images/SAJP7050.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-378", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Nghệ Thuật #378", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 895000, oldPrice: 1092000, rating: 4.8, soldCount: 1094, image: "assets/images/SBDL4196.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 17, rarity: "premium_rare", inStock: true },
    { id: "fl-379", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Nghệ Thuật #379", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1482000, rating: 4.9, soldCount: 1111, image: "assets/images/SCDX1012.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-380", vendorId: "vnd-05", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Nghệ Thuật #380", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 682000, rating: 5, soldCount: 1128, image: "assets/images/SDBE9275.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 19, rarity: "premium_rare", inStock: true },
    { id: "fl-381", vendorId: "vnd-06", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Thủ Đô Edition #381", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 200000, oldPrice: 250000, rating: 4.7, soldCount: 1145, image: "assets/images/SDZE9536.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 20, rarity: "common", inStock: true },
    { id: "fl-382", vendorId: "vnd-07", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Thủ Đô Edition #382", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 235000, oldPrice: 296000, rating: 4.8, soldCount: 1162, image: "assets/images/SFIQ6103.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-383", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Thủ Đô Edition #383", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 695000, oldPrice: 883000, rating: 4.9, soldCount: 1179, image: "assets/images/SHGN9961.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-384", vendorId: "vnd-09", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Thủ Đô Edition #384", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 627000, rating: 5, soldCount: 1196, image: "assets/images/SHMU4409.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-385", vendorId: "vnd-10", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Thủ Đô Edition #385", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1155000, rating: 4.7, soldCount: 1213, image: "assets/images/SHUP0694.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 24, rarity: "premium_rare", inStock: true },
    { id: "fl-386", vendorId: "vnd-11", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Signature Collection #386", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 575000, oldPrice: 748000, rating: 4.8, soldCount: 1230, image: "assets/images/SIUE8206.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: true, stock: 25, rarity: "premium_rare", inStock: true },
    { id: "fl-387", vendorId: "vnd-12", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Signature Collection #387", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 250000, oldPrice: 328000, rating: 4.9, soldCount: 1247, image: "assets/images/SLQW6329.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-388", vendorId: "vnd-13", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Signature Collection #388", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 905000, oldPrice: 1195000, rating: 5, soldCount: 1264, image: "assets/images/SMCB5717.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: false, stock: 27, rarity: "premium_rare", inStock: true },
    { id: "fl-389", vendorId: "vnd-14", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Signature Collection #389", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 865000, rating: 4.7, soldCount: 1281, image: "assets/images/SMGI7858.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-390", vendorId: "vnd-15", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Signature Collection #390", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 409000, rating: 4.8, soldCount: 1298, image: "assets/images/SPDC4333.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 29, rarity: "common", inStock: true },
    { id: "fl-391", vendorId: "vnd-01", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Luxury Floral #391", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 340000, oldPrice: 408000, rating: 4.9, soldCount: 1315, image: "assets/images/SRGI1392.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-392", vendorId: "vnd-02", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Luxury Floral #392", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 240000, oldPrice: 290000, rating: 5, soldCount: 1332, image: "assets/images/SUEZ5514.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-393", vendorId: "vnd-03", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Luxury Floral #393", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 135000, oldPrice: 165000, rating: 4.7, soldCount: 1349, image: "assets/images/SVKZ9817.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: true, stock: 32, rarity: "common", inStock: true },
    { id: "fl-394", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Luxury Floral #394", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1058000, rating: 4.8, soldCount: 1366, image: "assets/images/SWLS4421.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-395", vendorId: "vnd-05", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Luxury Floral #395", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 626000, rating: 4.9, soldCount: 1383, image: "assets/images/SWWH2717.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-396", vendorId: "vnd-06", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Hàn Quốc Mới #396", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 245000, oldPrice: 306000, rating: 5, soldCount: 1400, image: "assets/images/SYJV4697.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 35, rarity: "common", inStock: true },
    { id: "fl-397", vendorId: "vnd-07", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Hàn Quốc Mới #397", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 275000, oldPrice: 347000, rating: 4.7, soldCount: 1417, image: "assets/images/SYKE4033.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 36, rarity: "imported_mid", inStock: true },
    { id: "fl-398", vendorId: "vnd-08", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Hàn Quốc Mới #398", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 350000, oldPrice: 445000, rating: 4.8, soldCount: 1434, image: "assets/images/TAII2159.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-399", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Hàn Quốc Mới #399", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1312000, rating: 4.9, soldCount: 1451, image: "assets/images/TCKF0085.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-400", vendorId: "vnd-10", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Hàn Quốc Mới #400", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 406000, rating: 5, soldCount: 1468, image: "assets/images/TEBA3180.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-401", vendorId: "vnd-11", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Parisian Charm #401", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 260000, oldPrice: 338000, rating: 4.7, soldCount: 1485, image: "assets/images/TEUP7495.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-402", vendorId: "vnd-12", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Parisian Charm #402", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 205000, oldPrice: 269000, rating: 4.8, soldCount: 1502, image: "assets/images/TGKQ1255.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-403", vendorId: "vnd-13", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Parisian Charm #403", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 265000, oldPrice: 350000, rating: 4.9, soldCount: 1519, image: "assets/images/TGQA5770.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 17, rarity: "common", inStock: true },
    { id: "fl-404", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Parisian Charm #404", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2480000, rating: 5, soldCount: 1536, image: "assets/images/TGYQ4729.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-405", vendorId: "vnd-15", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Parisian Charm #405", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 683000, rating: 4.7, soldCount: 1553, image: "assets/images/TIFP1436.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-406", vendorId: "vnd-01", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Vintage Style #406", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 495000, oldPrice: 594000, rating: 4.8, soldCount: 1570, image: "assets/images/TIHK2051.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 20, rarity: "premium_rare", inStock: true },
    { id: "fl-407", vendorId: "vnd-02", title: "Bó Hoa Tím Thủy Chung Nghệ Thuật tim1", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 290000, oldPrice: 351000, rating: 4.9, soldCount: 1587, image: "assets/images/tim1.jpg", meaning: "Sắc tím mộng mơ thủy chung từ hoa cúc mẫu đơn và cát tường nhập khẩu, mang thông điệp yêu thương sâu sắc.", isFlashSale: true, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-408", vendorId: "vnd-03", title: "Bó Hoa Tím Thủy Chung Nghệ Thuật tim2", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 320000, oldPrice: 390000, rating: 5, soldCount: 1604, image: "assets/images/tim2.jpeg", meaning: "Sắc tím mộng mơ thủy chung từ hoa cúc mẫu đơn và cát tường nhập khẩu, mang thông điệp yêu thương sâu sắc.", isFlashSale: false, stock: 22, rarity: "imported_mid", inStock: true },
    { id: "fl-409", vendorId: "vnd-04", title: "Bó Hoa Tím Thủy Chung Nghệ Thuật tim3", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 350000, oldPrice: 431000, rating: 4.7, soldCount: 1621, image: "assets/images/tim3.jpg", meaning: "Sắc tím mộng mơ thủy chung từ hoa cúc mẫu đơn và cát tường nhập khẩu, mang thông điệp yêu thương sâu sắc.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-410", vendorId: "vnd-05", title: "Bó Hoa Tím Thủy Chung Nghệ Thuật tim4", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 380000, oldPrice: 471000, rating: 4.8, soldCount: 1638, image: "assets/images/tim4.jpg", meaning: "Sắc tím mộng mơ thủy chung từ hoa cúc mẫu đơn và cát tường nhập khẩu, mang thông điệp yêu thương sâu sắc.", isFlashSale: false, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-411", vendorId: "vnd-06", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Royal Bloom #411", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 395000, oldPrice: 494000, rating: 4.9, soldCount: 1655, image: "assets/images/TLQQ0755.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 25, rarity: "imported_mid", inStock: true },
    { id: "fl-412", vendorId: "vnd-07", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Royal Bloom #412", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 195000, oldPrice: 246000, rating: 5, soldCount: 1672, image: "assets/images/TLQV1818.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-413", vendorId: "vnd-08", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Royal Bloom #413", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 795000, oldPrice: 1010000, rating: 4.7, soldCount: 1689, image: "assets/images/TNZL2339.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-414", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Royal Bloom #414", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1542000, rating: 4.8, soldCount: 1706, image: "assets/images/TONQ3129.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-415", vendorId: "vnd-10", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Royal Bloom #415", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 710000, rating: 4.9, soldCount: 1723, image: "assets/images/TOPU9349.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 29, rarity: "premium_rare", inStock: true },
    { id: "fl-416", vendorId: "vnd-11", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Minimalist #416", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 375000, oldPrice: 488000, rating: 5, soldCount: 1740, image: "assets/images/TQQX3066.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-417", vendorId: "vnd-12", title: "Bó Hoa Trắng Tinh Khôi Thuần Khiết trang1", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 280000, oldPrice: 367000, rating: 4.7, soldCount: 1757, image: "assets/images/trang1.jpg", meaning: "Vẻ đẹp tinh khôi, thanh thuần của hoa tươi cánh trắng mang lại sự an yên và thanh lịch.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-418", vendorId: "vnd-13", title: "Bó Hoa Trắng Tinh Khôi Thuần Khiết trang2", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 310000, oldPrice: 409000, rating: 4.8, soldCount: 1774, image: "assets/images/trang2.jpg", meaning: "Vẻ đẹp tinh khôi, thanh thuần của hoa tươi cánh trắng mang lại sự an yên và thanh lịch.", isFlashSale: false, stock: 32, rarity: "common", inStock: true },
    { id: "fl-419", vendorId: "vnd-14", title: "Bó Hoa Trắng Tinh Khôi Thuần Khiết trang3", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 340000, oldPrice: 452000, rating: 4.9, soldCount: 1791, image: "assets/images/trang3.jpg", meaning: "Vẻ đẹp tinh khôi, thanh thuần của hoa tươi cánh trắng mang lại sự an yên và thanh lịch.", isFlashSale: false, stock: 33, rarity: "common", inStock: true },
    { id: "fl-420", vendorId: "vnd-15", title: "Bó Hoa Trắng Tinh Khôi Thuần Khiết trang4va21va24", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 370000, oldPrice: 496000, rating: 5, soldCount: 1808, image: "assets/images/trang4va21va24.jpg", meaning: "Vẻ đẹp tinh khôi, thanh thuần của hoa tươi cánh trắng mang lại sự an yên và thanh lịch.", isFlashSale: false, stock: 34, rarity: "common", inStock: true },
    { id: "fl-421", vendorId: "vnd-01", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Sweet Blossom #421", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 170000, oldPrice: 204000, rating: 4.7, soldCount: 1825, image: "assets/images/TSWC2769.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: true, stock: 35, rarity: "common", inStock: true },
    { id: "fl-422", vendorId: "vnd-02", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Sweet Blossom #422", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 205000, oldPrice: 248000, rating: 4.8, soldCount: 1842, image: "assets/images/TVRX6943.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-423", vendorId: "vnd-03", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Sweet Blossom #423", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 665000, oldPrice: 811000, rating: 4.9, soldCount: 1859, image: "assets/images/TWWY7842.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-424", vendorId: "vnd-04", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Sweet Blossom #424", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 800000, rating: 5, soldCount: 1876, image: "assets/images/TZAN1253.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 38, rarity: "imported_mid", inStock: true },
    { id: "fl-425", vendorId: "vnd-05", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Sweet Blossom #425", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 378000, rating: 4.7, soldCount: 93, image: "assets/images/UCHB7116.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 39, rarity: "common", inStock: true },
    { id: "fl-426", vendorId: "vnd-06", title: "Bó Hoa Mẫu Đơn Đỏ Ruby Quý Phái Hoàng Cung - Spring Breeze #426", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 650000, oldPrice: 813000, rating: 4.8, soldCount: 110, image: "assets/images/UEYE3642.WEBP", meaning: "Mẫu đơn đỏ thắm nhập khẩu hoàng gia kết hợp lá bạc Dollar và cỏ tuyết quý phái.", isFlashSale: false, stock: 15, rarity: "premium_rare", inStock: true },
    { id: "fl-427", vendorId: "vnd-07", title: "Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ - Spring Breeze #427", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 325000, oldPrice: 410000, rating: 4.9, soldCount: 127, image: "assets/images/UHWA9577.WEBP", meaning: "Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng và cát tường thanh nhã.", isFlashSale: false, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-428", vendorId: "vnd-08", title: "Kệ Hoa Lan Vũ Nữ Hoàng Kim Thịnh Vượng - Spring Breeze #428", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 875000, oldPrice: 1111000, rating: 5, soldCount: 144, image: "assets/images/ULOU2664.WEBP", meaning: "Cành lan vũ nữ vàng ươm buông rủ kiêu sa mang lại may mắn, tài khí cho doanh nghiệp.", isFlashSale: true, stock: 17, rarity: "premium_rare", inStock: true },
    { id: "fl-429", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Spring Breeze #429", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1101000, rating: 4.7, soldCount: 161, image: "assets/images/UOYB9446.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 18, rarity: "imported_mid", inStock: true },
    { id: "fl-430", vendorId: "vnd-10", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Spring Breeze #430", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 651000, rating: 4.8, soldCount: 178, image: "assets/images/UOYS2237.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 19, rarity: "imported_mid", inStock: true },
    { id: "fl-431", vendorId: "vnd-11", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Autumn Glow #431", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 310000, oldPrice: 403000, rating: 4.9, soldCount: 195, image: "assets/images/UQPQ6499.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-432", vendorId: "vnd-12", title: "Bó Hoa Tím Thủy Chung Nghệ Thuật UTIM5034", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 290000, oldPrice: 380000, rating: 5, soldCount: 212, image: "assets/images/UTIM5034.WEBP", meaning: "Sắc tím mộng mơ thủy chung từ hoa cúc mẫu đơn và cát tường nhập khẩu, mang thông điệp yêu thương sâu sắc.", isFlashSale: false, stock: 21, rarity: "imported_mid", inStock: true },
    { id: "fl-433", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Autumn Glow #433", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 175000, oldPrice: 231000, rating: 4.7, soldCount: 229, image: "assets/images/UUNT2111.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 22, rarity: "common", inStock: true },
    { id: "fl-434", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Lưỡi Tím Độc Đáo 4 Cành - Autumn Glow #434", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1025000, oldPrice: 1363000, rating: 4.8, soldCount: 246, image: "assets/images/UUOZ6044.WEBP", meaning: "Sự kết hợp tinh tế giữa nền trắng tinh và tâm nhụy tím tạo điểm nhấn sang trọng hút mắt.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-435", vendorId: "vnd-15", title: "Giỏ Hoa Gỗ Nghệ Thuật Vintage Thanh Lịch - Autumn Glow #435", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 315000, oldPrice: 422000, rating: 4.9, soldCount: 263, image: "assets/images/UUYL4145.WEBP", meaning: "Giỏ gỗ mộc mạc cắm hoa hồng pastel, cát tường và lá bạc, mang hơi thở thiên nhiên mộng mơ.", isFlashSale: true, stock: 24, rarity: "imported_mid", inStock: true },
    { id: "fl-436", vendorId: "vnd-01", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Classic Romance #436", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 215000, oldPrice: 258000, rating: 5, soldCount: 280, image: "assets/images/UWZZ2745.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 25, rarity: "common", inStock: true },
    { id: "fl-437", vendorId: "vnd-02", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Classic Romance #437", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 245000, oldPrice: 296000, rating: 4.7, soldCount: 297, image: "assets/images/VBHF0300.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-438", vendorId: "vnd-03", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Classic Romance #438", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 320000, oldPrice: 390000, rating: 4.8, soldCount: 314, image: "assets/images/VDPX9259.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-439", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Classic Romance #439", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2294000, rating: 4.9, soldCount: 331, image: "assets/images/VECQ8800.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-440", vendorId: "vnd-05", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Classic Romance #440", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 632000, rating: 5, soldCount: 348, image: "assets/images/VFUY1948.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-441", vendorId: "vnd-06", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Noble Touch #441", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 335000, oldPrice: 419000, rating: 4.7, soldCount: 365, image: "assets/images/VIVU5239.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-442", vendorId: "vnd-07", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Noble Touch #442", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 175000, oldPrice: 221000, rating: 4.8, soldCount: 382, image: "assets/images/VJGJ3218.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: true, stock: 31, rarity: "common", inStock: true },
    { id: "fl-443", vendorId: "vnd-08", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Noble Touch #443", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 235000, oldPrice: 298000, rating: 4.9, soldCount: 399, image: "assets/images/VLUY0548.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 32, rarity: "common", inStock: true },
    { id: "fl-444", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Noble Touch #444", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 1965000, rating: 5, soldCount: 416, image: "assets/images/VMHY1410.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 33, rarity: "premium_rare", inStock: true },
    { id: "fl-445", vendorId: "vnd-10", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Noble Touch #445", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 439000, rating: 4.7, soldCount: 433, image: "assets/images/VMKT4589.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 34, rarity: "common", inStock: true },
    { id: "fl-446", vendorId: "vnd-11", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Fresh Cut #446", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 465000, oldPrice: 605000, rating: 4.8, soldCount: 450, image: "assets/images/VNQC4217.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 35, rarity: "premium_rare", inStock: true },
    { id: "fl-447", vendorId: "vnd-12", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Fresh Cut #447", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 325000, oldPrice: 426000, rating: 4.9, soldCount: 467, image: "assets/images/VSSE4741.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 36, rarity: "imported_mid", inStock: true },
    { id: "fl-448", vendorId: "vnd-13", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Fresh Cut #448", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 385000, oldPrice: 508000, rating: 5, soldCount: 484, image: "assets/images/VSXK5852.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 37, rarity: "imported_mid", inStock: true },
    { id: "fl-449", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Fresh Cut #449", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1603000, rating: 4.7, soldCount: 501, image: "assets/images/VSXN6211.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-450", vendorId: "vnd-15", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Fresh Cut #450", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 737000, rating: 4.8, soldCount: 518, image: "assets/images/VUBS5118.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 39, rarity: "premium_rare", inStock: true },
    { id: "fl-451", vendorId: "vnd-01", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Nghệ Thuật #451", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 365000, oldPrice: 438000, rating: 4.9, soldCount: 535, image: "assets/images/VXJY7367.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: false, stock: 15, rarity: "imported_mid", inStock: true },
    { id: "fl-452", vendorId: "vnd-02", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Nghệ Thuật #452", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 165000, oldPrice: 200000, rating: 5, soldCount: 552, image: "assets/images/WFGR4055.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 16, rarity: "common", inStock: true },
    { id: "fl-453", vendorId: "vnd-03", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Nghệ Thuật #453", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 765000, oldPrice: 933000, rating: 4.7, soldCount: 569, image: "assets/images/WHFM8331.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-454", vendorId: "vnd-04", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Nghệ Thuật #454", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 603000, rating: 4.8, soldCount: 586, image: "assets/images/WHXD3508.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-455", vendorId: "vnd-05", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Nghệ Thuật #455", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1110000, rating: 4.9, soldCount: 603, image: "assets/images/WIOO6123.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 19, rarity: "premium_rare", inStock: true },
    { id: "fl-456", vendorId: "vnd-06", title: "Bó Hoa Hồng Trắng O'Hara Thơm Ngát Thuần Khiết - Thủ Đô Edition #456", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 345000, oldPrice: 431000, rating: 5, soldCount: 620, image: "assets/images/WKQT8657.WEBP", meaning: "Hồng O'Hara trắng Pháp với hương thơm nước hoa tự nhiên say đắm lòng người.", isFlashSale: true, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-457", vendorId: "vnd-07", title: "Bó Hoa Cúc Mẫu Đơn Tím Pastel & Hồng Phấn - Thủ Đô Edition #457", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 145000, oldPrice: 183000, rating: 4.7, soldCount: 637, image: "assets/images/WLMK1308.WEBP", meaning: "Cúc mẫu đơn tím pastel phối hoa baby và cẩm chướng xinh xắn chúc mừng tuổi mới an lành.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-458", vendorId: "vnd-08", title: "Kệ Hoa Khai Trương Đại Cát Đại Lợi Hồng Phát - Thủ Đô Edition #458", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 835000, oldPrice: 1060000, rating: 4.8, soldCount: 654, image: "assets/images/WLYE4852.WEBP", meaning: "Kệ hoa 2 tầng sang trọng kết hợp hoa đồng tiền, hướng dương, lan vũ nữ và hoa hồng cam.", isFlashSale: false, stock: 22, rarity: "premium_rare", inStock: true },
    { id: "fl-459", vendorId: "vnd-09", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Thủ Đô Edition #459", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 832000, rating: 4.9, soldCount: 671, image: "assets/images/WSPQ6392.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 23, rarity: "imported_mid", inStock: true },
    { id: "fl-460", vendorId: "vnd-10", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Thủ Đô Edition #460", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 393000, rating: 5, soldCount: 688, image: "assets/images/WTWX5548.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 24, rarity: "common", inStock: true },
    { id: "fl-461", vendorId: "vnd-11", title: "Bó Hoa Hồng Kem Dâu & Cát Tường Pastel - Signature Collection #461", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 245000, oldPrice: 319000, rating: 4.7, soldCount: 705, image: "assets/images/WVIP3377.WEBP", meaning: "Sự hòa quyện ngọt ngào giữa hồng kem dâu và cát tường viền tím, dịu dàng say đắm.", isFlashSale: false, stock: 25, rarity: "common", inStock: true },
    { id: "fl-462", vendorId: "vnd-12", title: "Bó Hoa Cát Tường Xoăn Nhật Bản Tone Kẹo Ngọt - Signature Collection #462", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 280000, oldPrice: 367000, rating: 4.8, soldCount: 722, image: "assets/images/WZGR3429.WEBP", meaning: "Cát tường cánh xoăn bồng bềnh màu hồng phấn phối cùng cúc tana và cỏ đồng nội tươi mới.", isFlashSale: false, stock: 26, rarity: "common", inStock: true },
    { id: "fl-463", vendorId: "vnd-13", title: "Kệ Hoa Khai Trương Minimalist Hiện Đại Sang Trọng - Signature Collection #463", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 635000, oldPrice: 838000, rating: 4.9, soldCount: 739, image: "assets/images/WZIF8241.WEBP", meaning: "Thiết kế khung sắt mỹ thuật phong cách Hàn Quốc tối giản kết hợp hoa nhập khẩu cao cấp.", isFlashSale: true, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-464", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Tím Nữ Hoàng Phú Quý 3 Cành - Signature Collection #464", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 860000, oldPrice: 1144000, rating: 5, soldCount: 756, image: "assets/images/WZWY9979.WEBP", meaning: "Sắc tím hoàng gia quyền quý, bền đẹp trên 6 tuần, thích hợp biếu tặng đối tác cấp cao.", isFlashSale: false, stock: 28, rarity: "imported_mid", inStock: true },
    { id: "fl-465", vendorId: "vnd-15", title: "Hộp Hoa Tròn Romance Kèm Bánh Macaron Pháp - Signature Collection #465", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 505000, oldPrice: 677000, rating: 4.7, soldCount: 773, image: "assets/images/XAMB9779.WEBP", meaning: "Hộp quà tròn bọc nhung cao cấp cắm hoa tươi nghệ thuật phối cùng bánh ngọt lãng mạn.", isFlashSale: false, stock: 29, rarity: "imported_mid", inStock: true },
    { id: "fl-466", vendorId: "vnd-01", title: "Bó Hoa Sắc Xanh Lam Hy Vọng xanh1", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 315000, oldPrice: 378000, rating: 4.8, soldCount: 790, image: "assets/images/xanh1.webp", meaning: "Màu xanh mát lành của biển trời mang lại cảm giác bình yên, tươi mới và tràn đầy sức sống.", isFlashSale: false, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-467", vendorId: "vnd-02", title: "Bó Hoa Sắc Xanh Lam Hy Vọng xanh2", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 350000, oldPrice: 424000, rating: 4.9, soldCount: 807, image: "assets/images/xanh2.jpg", meaning: "Màu xanh mát lành của biển trời mang lại cảm giác bình yên, tươi mới và tràn đầy sức sống.", isFlashSale: false, stock: 31, rarity: "imported_mid", inStock: true },
    { id: "fl-468", vendorId: "vnd-03", title: "Bó Hoa Sắc Xanh Lam Hy Vọng xanh3", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 385000, oldPrice: 470000, rating: 5, soldCount: 824, image: "assets/images/xanh3.jpeg", meaning: "Màu xanh mát lành của biển trời mang lại cảm giác bình yên, tươi mới và tràn đầy sức sống.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-469", vendorId: "vnd-04", title: "Bó Hoa Sắc Xanh Lam Hy Vọng xanh4", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 280000, oldPrice: 344000, rating: 4.7, soldCount: 841, image: "assets/images/xanh4.jpg", meaning: "Màu xanh mát lành của biển trời mang lại cảm giác bình yên, tươi mới và tràn đầy sức sống.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-470", vendorId: "vnd-05", title: "Bó Hoa Sắc Xanh Lam Hy Vọng XANH6199", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 315000, oldPrice: 391000, rating: 4.8, soldCount: 858, image: "assets/images/XANH6199.WEBP", meaning: "Màu xanh mát lành của biển trời mang lại cảm giác bình yên, tươi mới và tràn đầy sức sống.", isFlashSale: true, stock: 34, rarity: "imported_mid", inStock: true },
    { id: "fl-471", vendorId: "vnd-06", title: "Bó Hoa Hồng Lạc Thần Tone Tím Mộng Mơ - Hàn Quốc Mới #471", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 280000, oldPrice: 350000, rating: 4.9, soldCount: 875, image: "assets/images/XCJR3678.WEBP", meaning: "Hồng Lạc Thần tím tro huyền ảo phối cùng hoa cúc mẫu đơn và cành bay nghệ thuật.", isFlashSale: false, stock: 35, rarity: "imported_mid", inStock: true },
    { id: "fl-472", vendorId: "vnd-07", title: "Bó Hoa Hướng Dương & Cúc Ping Pong Vàng Chanh - Hàn Quốc Mới #472", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 180000, oldPrice: 227000, rating: 5, soldCount: 892, image: "assets/images/XESF2148.WEBP", meaning: "Hướng dương rực rỡ kết hợp cúc ping pong tròn xoe như những nụ cười chúc tuổi mới thành công.", isFlashSale: false, stock: 36, rarity: "common", inStock: true },
    { id: "fl-473", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương Mặt Trời Rực Rỡ Hy Vọng - Hàn Quốc Mới #473", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 145000, oldPrice: 184000, rating: 4.7, soldCount: 909, image: "assets/images/XIHE7614.WEBP", meaning: "Hướng dương vàng rực hướng về phía trước, chúc khởi sự hanh thông và hồng phát tài lộc.", isFlashSale: false, stock: 37, rarity: "common", inStock: true },
    { id: "fl-474", vendorId: "vnd-09", title: "Chậu Lan Hồ Điệp Hồng Phấn Pastel Duyên Dáng 8 Cành - Hàn Quốc Mới #474", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1865000, oldPrice: 2387000, rating: 4.8, soldCount: 926, image: "assets/images/XKBP6953.WEBP", meaning: "Sắc hồng pastel ngọt ngào như lời chúc gia đạo bình an, hạnh phúc và phú quý viên mãn.", isFlashSale: false, stock: 38, rarity: "premium_rare", inStock: true },
    { id: "fl-475", vendorId: "vnd-10", title: "Lẵng Hoa Gỗ Cẩm Tú Cầu Xanh Lam & Hồng Trắng - Hàn Quốc Mới #475", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 510000, oldPrice: 658000, rating: 4.9, soldCount: 943, image: "assets/images/XLBT1191.WEBP", meaning: "Thiết kế lẵng hiện đại với hoa cẩm tú cầu lam ngọc chủ đạo, dịu mát và sang trọng.", isFlashSale: false, stock: 39, rarity: "imported_mid", inStock: true },
    { id: "fl-476", vendorId: "vnd-11", title: "Bó Hoa Hồng Baby Phấn Khổng Lồ Paris Dream - Parisian Charm #476", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 290000, oldPrice: 377000, rating: 5, soldCount: 960, image: "assets/images/XMKM4047.WEBP", meaning: "Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ lụa mềm mại, ngọt ngào thuần khiết.", isFlashSale: false, stock: 15, rarity: "common", inStock: true },
    { id: "fl-477", vendorId: "vnd-12", title: "Bó Hoa Chuông Tím Campanula Huyền Bí Ban Mai - Parisian Charm #477", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 215000, oldPrice: 282000, rating: 4.7, soldCount: 977, image: "assets/images/XMSU1131.WEBP", meaning: "Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định và lòng biết ơn.", isFlashSale: true, stock: 16, rarity: "imported_mid", inStock: true },
    { id: "fl-478", vendorId: "vnd-13", title: "Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim - Parisian Charm #478", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 290000, oldPrice: 383000, rating: 4.8, soldCount: 994, image: "assets/images/XOBL1765.WEBP", meaning: "Thược dược đỏ phối lan vũ nữ rực rỡ tượng trưng cho sự thịnh vượng bền lâu.", isFlashSale: false, stock: 17, rarity: "imported_mid", inStock: true },
    { id: "fl-479", vendorId: "vnd-14", title: "Chậu Lan Hồ Điệp Vàng Hoàng Kim Chiêu Tài 6 Cành - Parisian Charm #479", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1535000, oldPrice: 2042000, rating: 4.9, soldCount: 1011, image: "assets/images/XPFI0193.WEBP", meaning: "Màu vàng hoàng kim rực rỡ đón tài rước lộc, cánh hoa xòe rộng đối xứng mang vượng khí cát tường.", isFlashSale: false, stock: 18, rarity: "premium_rare", inStock: true },
    { id: "fl-480", vendorId: "vnd-15", title: "Giỏ Hoa Khai Xuân Như Ý Cẩm Chướng & Hồng Cam - Parisian Charm #480", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 340000, oldPrice: 456000, rating: 5, soldCount: 1028, image: "assets/images/XQNB7271.WEBP", meaning: "Tone màu ấm áp tươi vui, giỏ hoa mang đến nguồn năng lượng an vui cho mọi gia đình.", isFlashSale: false, stock: 19, rarity: "common", inStock: true },
    { id: "fl-481", vendorId: "vnd-01", title: "Bó Hoa Hồng Đỏ Nhung Ecuador Meet Flora - Vintage Style #481", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 305000, oldPrice: 366000, rating: 4.7, soldCount: 1045, image: "assets/images/XRPO2227.WEBP", meaning: "Hồng đỏ nhung Ecuador cánh xoăn nhung tuyết, biểu tượng tình yêu nồng nàn bất diệt và chung thủy.", isFlashSale: false, stock: 20, rarity: "imported_mid", inStock: true },
    { id: "fl-482", vendorId: "vnd-02", title: "Bó Hoa Cẩm Tú Cầu Xanh Lam Baby Hàn Quốc - Vintage Style #482", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 250000, oldPrice: 303000, rating: 4.8, soldCount: 1062, image: "assets/images/XTAD6029.WEBP", meaning: "Đóa cẩm tú cầu xanh bồng bềnh điểm xuyết baby trắng tinh khôi và lá đô la thơm dịu.", isFlashSale: false, stock: 21, rarity: "common", inStock: true },
    { id: "fl-483", vendorId: "vnd-03", title: "Bó Hoa Hồng Cam Spirit Năng Lượng Khởi Nghiệp - Vintage Style #483", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 310000, oldPrice: 378000, rating: 4.9, soldCount: 1079, image: "assets/images/XTBB2412.WEBP", meaning: "Hồng cam Spirit nổi bật rực lửa, truyền cảm hứng đam mê và năng lượng bứt phá thành công.", isFlashSale: false, stock: 22, rarity: "common", inStock: true },
    { id: "fl-484", vendorId: "vnd-04", title: "Chậu Lan Hồ Điệp Trắng Đại Cát 5 Cành Tinh Khôi - Vintage Style #484", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 1205000, oldPrice: 1482000, rating: 5, soldCount: 1096, image: "assets/images/XTYQ8813.WEBP", meaning: "Lan hồ điệp trắng cánh dày chuẩn loại A, trang trí chậu gốm sứ Bát Tràng và nơ nhung đỏ cao cấp.", isFlashSale: true, stock: 23, rarity: "premium_rare", inStock: true },
    { id: "fl-485", vendorId: "vnd-05", title: "Lẵng Giỏ Mây Hoa Mẫu Đơn & Hồng Trà Anh Quốc - Vintage Style #485", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 550000, oldPrice: 682000, rating: 4.7, soldCount: 1113, image: "assets/images/XTZH9885.WEBP", meaning: "Giỏ mây đan thủ công chứa đầy đóa mẫu đơn nhập khẩu và hồng trà thanh tao cao cấp.", isFlashSale: false, stock: 24, rarity: "premium_rare", inStock: true },
    { id: "fl-486", vendorId: "vnd-06", title: "Bó Hoa Hồng Trà Juliet Nữ Hoàng Kiêu Kỳ - Royal Bloom #486", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 435000, oldPrice: 544000, rating: 4.8, soldCount: 1130, image: "assets/images/XXQZ5318.WEBP", meaning: "Hồng triệu đô Juliet tone cam đào quý phái, thanh lịch và đài các bậc nhất thế giới.", isFlashSale: false, stock: 25, rarity: "premium_rare", inStock: true },
    { id: "fl-487", vendorId: "vnd-07", title: "Bó Hoa Thược Dược Cổ Điển Mùa Thu Thơ Mộng - Royal Bloom #487", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 295000, oldPrice: 372000, rating: 4.9, soldCount: 1147, image: "assets/images/XZFW0632.WEBP", meaning: "Thược dược đa sắc kết hợp hoa sen đá và lá nguyệt quế tạo nên vẻ đẹp hoài niệm, sâu lắng.", isFlashSale: false, stock: 26, rarity: "imported_mid", inStock: true },
    { id: "fl-488", vendorId: "vnd-08", title: "Bó Hoa Hướng Dương & Thiên Điểu Vươn Cao - Royal Bloom #488", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 355000, oldPrice: 451000, rating: 5, soldCount: 1164, image: "assets/images/YAVD3811.WEBP", meaning: "Hoa thiên điểu kiêu hãnh vươn cao cùng hướng dương chúc công việc luôn thăng tiến vượt bậc.", isFlashSale: false, stock: 27, rarity: "imported_mid", inStock: true },
    { id: "fl-489", vendorId: "vnd-09", title: "Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng - Royal Bloom #489", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 490000, oldPrice: 627000, rating: 4.7, soldCount: 1181, image: "assets/images/YBEQ1005.WEBP", meaning: "Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát quý phái.", isFlashSale: false, stock: 28, rarity: "premium_rare", inStock: true },
    { id: "fl-490", vendorId: "vnd-10", title: "Giỏ Hoa Trái Cây & Hoa Tươi Nhập Khẩu Thượng Hạng - Royal Bloom #490", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 895000, oldPrice: 1155000, rating: 4.8, soldCount: 1198, image: "assets/images/YCNA0701.WEBP", meaning: "Kết hợp nho mẫu đơn, táo Envy và hoa hồng nhập khẩu, món quà sức khỏe vẹn toàn.", isFlashSale: false, stock: 29, rarity: "premium_rare", inStock: true },
    { id: "fl-491", vendorId: "vnd-11", title: "Bó Hoa Tulip Hà Lan Tình Nồng Sweet Romance - Minimalist #491", category: "tinh-yeu", categoryName: "Hoa Tình Yêu", price: 335000, oldPrice: 436000, rating: 4.9, soldCount: 1215, image: "assets/images/YDSE9721.WEBP", meaning: "Tulip đỏ và hồng phấn tươi thắm, mang thông điệp tình yêu tinh tế và lời hứa hẹn trọn đời.", isFlashSale: true, stock: 30, rarity: "imported_mid", inStock: true },
    { id: "fl-492", vendorId: "vnd-12", title: "Bó Hoa Cúc Tana Mộc Mạc Tươi Vui Trong Nắng - Minimalist #492", category: "sinh-nhat", categoryName: "Hoa Sinh Nhật", price: 135000, oldPrice: 177000, rating: 5, soldCount: 1232, image: "assets/images/YGTA1394.WEBP", meaning: "Những bông cúc Tana nhỏ nhắn như mặt trời tí hon, mang lại niềm vui rạng rỡ ngày sinh nhật.", isFlashSale: false, stock: 31, rarity: "common", inStock: true },
    { id: "fl-493", vendorId: "vnd-13", title: "Lẵng Hoa Khai Trương Hồng Phát Rạng Rỡ Doanh Môn - Minimalist #493", category: "khai-truong", categoryName: "Hoa Khai Trương", price: 735000, oldPrice: 970000, rating: 4.7, soldCount: 1249, image: "assets/images/YHFU4497.WEBP", meaning: "Lẵng hoa để bàn tone đỏ cam sang trọng, lời chúc mở lối thành công và kinh doanh phát đạt.", isFlashSale: false, stock: 32, rarity: "imported_mid", inStock: true },
    { id: "fl-494", vendorId: "vnd-14", title: "Bình Lan Hồ Điệp Đột Biến Ngũ Sắc Mini Để Bàn - Minimalist #494", category: "lan-ho-diep", categoryName: "Lan Hồ Điệp", price: 650000, oldPrice: 865000, rating: 4.8, soldCount: 1266, image: "assets/images/YIKK9360.WEBP", meaning: "Lan hồ điệp đột biến tia hồng cam độc bản, nhỏ gọn trang trí bàn làm việc sang trọng.", isFlashSale: false, stock: 33, rarity: "imported_mid", inStock: true },
    { id: "fl-495", vendorId: "vnd-15", title: "Giỏ Mây Hoa Cúc Tana & Hướng Dương Đồng Nội - Minimalist #495", category: "gio-hoa", categoryName: "Giỏ Hoa Cao Cấp", price: 305000, oldPrice: 409000, rating: 4.9, soldCount: 1283, image: "assets/images/YKCS8292.WEBP", meaning: "Món quà đồng quê bình yên, thích hợp đặt phòng khách hoặc bàn làm việc thư thái.", isFlashSale: false, stock: 34, rarity: "common", inStock: true }
];
const ALL_36_PRODUCTS = ALL_PRODUCTS; // Backward compatibility alias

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
const CURRENT_CATALOG_VERSION = '2026.11.04.v3_all_495_unique_flowers';
let marketplaceProducts = (() => {
    try {
        const savedVer = localStorage.getItem('hiuly_catalog_version');
        const saved = JSON.parse(localStorage.getItem('hiuly_products'));
        if (savedVer === CURRENT_CATALOG_VERSION && saved && Array.isArray(saved) && saved.length >= ALL_PRODUCTS.length) {
            return saved;
        }
    } catch (e) {
        console.warn('Syncing marketplaceProducts', e);
    }
    localStorage.setItem('hiuly_catalog_version', CURRENT_CATALOG_VERSION);
    localStorage.setItem('hiuly_products', JSON.stringify(ALL_PRODUCTS));
    return ALL_PRODUCTS;
})();
let VENDORS = (() => {
    try {
        const saved = JSON.parse(localStorage.getItem('hiuly_vendors'));
        if (saved && Array.isArray(saved) && saved.length >= INITIAL_VENDORS.length) return saved;
    } catch(e) {}
    localStorage.setItem('hiuly_vendors', JSON.stringify(INITIAL_VENDORS));
    return INITIAL_VENDORS;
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
        customerEmail: 'khachhang@gmail.com',
        address: 'Số 42 Đinh Tiên Hoàng, Hoàn Kiếm, Hà Nội',
        deliveryDate: '2026-10-30',
        deliveryTime: '08:00 - 10:00',
        cardMsg: 'Chúc mừng sinh nhật em gái yêu quý! ❤️',
        items: [{ id: 'fl-001', title: 'Bó Hoa Hồng Baby Phấn Khổng Lồ Sweet Romance', price: 185000, qty: 1 }],
        subtotal: 185000,
        commissionFee: 14800,
        vendorNet: 170200,
        status: 'wc-completed',
        statusText: '✅ Giao thành công',
        hasReviewed: false,
        createdAt: '2026-10-28 09:30'
    }
];

let productReviews = JSON.parse(localStorage.getItem('hiuly_reviews')) || SEED_PRODUCT_REVIEWS;
let chatHistories = JSON.parse(localStorage.getItem('hiuly_chat_histories')) || {};
let chatHandoverStatus = JSON.parse(localStorage.getItem('hiuly_chat_handover')) || {};

// SPA ROUTING & NAVIGATION STATE (REQUIREMENT 4)
let currentView = 'home'; // 'home', 'storefront', 'product'
let currentStorefrontVendorId = 'vnd-01';
let currentPdpProductId = 'fl-01';
let currentPdpSelectedSize = 'standard';
let currentFromVendorId = null;
let currentFormReviewStar = 5;
let currentOrderReviewStar = 5;
let currentMyOrdersFilterTab = 'all';

// GPS & RADIUS STATE (REQUIREMENT 1)
let userGpsCoords = null; // { lat, lng }
let activeDistrictKey = 'hoankiem';
let activeRadiusLimit = 'all'; // 'all', 5, 15, 40, 80
let activeCategory = 'all';
let platformVoucher = null;
let shopVouchers = {};
let currentChatVendor = null;
let wishlist = JSON.parse(localStorage.getItem('hiuly_wishlist')) || [];
let unreadNotificationsCount = 3;
let reservationInterval = null;
let flashSaleInterval = null;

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
    localStorage.setItem('hiuly_vendors', JSON.stringify(VENDORS));
    localStorage.setItem('hiuly_users', JSON.stringify(users));
    localStorage.setItem('hiuly_current_user', JSON.stringify(currentUser));
    localStorage.setItem('hiuly_cart', JSON.stringify(cart));
    localStorage.setItem('hiuly_sub_orders', JSON.stringify(subOrders));
    localStorage.setItem('hiuly_reviews', JSON.stringify(productReviews));
    localStorage.setItem('hiuly_wishlist', JSON.stringify(wishlist));
    localStorage.setItem('hiuly_chat_histories', JSON.stringify(chatHistories));
    localStorage.setItem('hiuly_chat_handover', JSON.stringify(chatHandoverStatus));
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


// =============================================================================
// ADVANCED E-COMMERCE ENGINES (WISHLIST, AUTOCOMPLETE, FLASH SALE, VAT, GDPR)
// =============================================================================

// --- 1. WISHLIST ENGINE (NÂNG CAO 4.1) ---
function toggleWishlist(productId) {
    const idx = wishlist.indexOf(productId);
    if (idx > -1) {
        wishlist.splice(idx, 1);
        showToast('Đã xóa khỏi danh sách yêu thích');
    } else {
        wishlist.push(productId);
        showToast('❤️ Đã thêm vào danh sách yêu thích!');
    }
    localStorage.setItem('hiuly_wishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    updatePdpWishlistButton(productId);
}

function updateWishlistBadge() {
    const badge = document.getElementById('wishlist-count-badge');
    if (badge) {
        badge.innerText = wishlist.length;
        badge.style.display = wishlist.length > 0 ? 'inline-block' : 'none';
    }
}

function updatePdpWishlistButton(productId) {
    const btn = document.getElementById('pdp-wishlist-btn');
    if (!btn) return;
    const isWish = wishlist.includes(productId);
    btn.classList.toggle('active', isWish);
    btn.innerHTML = `<i data-lucide="heart" style="width:16px; height:16px; fill:${isWish ? '#e11d48' : 'none'}; color:${isWish ? '#e11d48' : '#e11d48'};"></i> ${isWish ? 'Đã Yêu Thích' : 'Yêu Thích'}`;
    if (window.lucide) lucide.createIcons();
}

function togglePdpWishlist() {
    if (!currentPdpProductId) return;
    toggleWishlist(currentPdpProductId);
}

function openWishlistModal() {
    const container = document.getElementById('wishlist-items-container');
    if (!container) return;

    if (wishlist.length === 0) {
        container.innerHTML = '<div style="text-align:center; padding:32px; color:#64748b;">Bạn chưa lưu bó hoa yêu thích nào. Hãy nhấn biểu tượng ❤️ trên sản phẩm để lưu lại!</div>';
    } else {
        const items = marketplaceProducts.filter(p => wishlist.includes(p.id));
        container.innerHTML = items.map(p => `
            <div style="display:flex; align-items:center; justify-content:space-between; padding:12px; border-bottom:1px solid #f1f5f9; gap:12px;">
                <img src="${p.image}" style="width:64px; height:64px; object-fit:cover; border-radius:8px;" onerror="this.src='assets/images/flower_1.png'">
                <div style="flex:1;">
                    <div style="font-weight:700; font-size:14px; color:#1e293b; cursor:pointer;" onclick="closeModal('wishlist-modal'); navigateTo('product', { productId: '${p.id}' })">${p.title}</div>
                    <div style="color:#e11d48; font-weight:800; font-size:13px; margin-top:2px;">${formatCurrency(p.price)}</div>
                </div>
                <div style="display:flex; gap:8px;">
                    <button class="btn-primary" style="padding:6px 12px; font-size:12px;" onclick="addToCart('${p.id}', 1); closeModal('wishlist-modal'); toggleCartDrawer(true);">+ Giỏ hàng</button>
                    <button style="background:none; border:none; color:#ef4444; font-size:18px; cursor:pointer;" onclick="toggleWishlist('${p.id}'); openWishlistModal();" title="Xóa">✕</button>
                </div>
            </div>
        `).join('');
    }

    document.getElementById('wishlist-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

// --- 2. LIVE SEARCH AUTOCOMPLETE (NÂNG CAO 4.2) ---
function handleSearchAutocomplete(keyword) {
    const box = document.getElementById('search-autocomplete-box');
    if (!box) return;

    if (!keyword || keyword.trim().length === 0) {
        const hotKeywords = ['Hoa hồng Ecuador', 'Khai trương hồng phát', 'Bó hoa baby', 'Lan hồ điệp', 'Hoa sinh nhật'];
        box.innerHTML = `
            <div style="padding:10px 14px; font-size:11px; font-weight:700; color:#94a3b8; text-transform:uppercase; letter-spacing:0.5px;">🔥 Từ khóa tìm kiếm phổ biến</div>
            ${hotKeywords.map(kw => `
                <div class="autocomplete-item" onclick="selectSearchKeyword('${kw}')">
                    <span style="display:flex; align-items:center; gap:8px;"><i data-lucide="trending-up" style="width:14px; height:14px; color:#e11d48;"></i> ${kw}</span>
                    <span style="font-size:11px; color:#94a3b8;">Thịnh hành</span>
                </div>
            `).join('')}
        `;
        box.classList.remove('hidden');
        if (window.lucide) lucide.createIcons();
        return;
    }

    const norm = removeVietnameseTones(keyword.trim().toLowerCase());
    const matches = marketplaceProducts.filter(p => {
        return removeVietnameseTones(p.title.toLowerCase()).includes(norm) ||
               removeVietnameseTones(p.categoryName.toLowerCase()).includes(norm);
    }).slice(0, 5);

    if (matches.length === 0) {
        box.innerHTML = `<div style="padding:14px; text-align:center; color:#64748b; font-size:12px;">Không tìm thấy hoa phù hợp với "<strong>${keyword}</strong>"</div>`;
    } else {
        box.innerHTML = `
            <div style="padding:8px 14px; font-size:11px; font-weight:700; color:#94a3b8;">GỢI Ý TÌM KIẾM THEO THỜI GIAN THỰC</div>
            ${matches.map(p => `
                <div class="autocomplete-item" onclick="selectAutocompleteProduct('${p.id}')">
                    <div style="display:flex; align-items:center; gap:10px;">
                        <img src="${p.image}" style="width:36px; height:36px; border-radius:6px; object-fit:cover;" onerror="this.src='assets/images/flower_1.png'">
                        <div>
                            <div style="font-weight:600; font-size:13px; color:#1e293b;">${p.title}</div>
                            <small style="color:#e11d48; font-weight:700;">${formatCurrency(p.price)}</small>
                        </div>
                    </div>
                    <span style="font-size:11px; color:#64748b; background:#f1f5f9; padding:2px 8px; border-radius:12px;">Xem hoa</span>
                </div>
            `).join('')}
        `;
    }
    box.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

function selectSearchKeyword(kw) {
    const input = document.getElementById('search-input');
    if (input) input.value = kw;
    const box = document.getElementById('search-autocomplete-box');
    if (box) box.classList.add('hidden');
    renderProducts(kw);
}

function selectAutocompleteProduct(prodId) {
    const box = document.getElementById('search-autocomplete-box');
    if (box) box.classList.add('hidden');
    navigateTo('product', { productId: prodId });
}

// --- 3. FLASH SALE COUNTDOWN TIMER (NÂNG CAO 4.3) ---
function initFlashSaleTimer() {
    let remainingSeconds = 2 * 3600 + 45 * 60 + 30; // 02:45:30
    const hEl = document.getElementById('fs-hour');
    const mEl = document.getElementById('fs-min');
    const sEl = document.getElementById('fs-sec');

    if (!hEl || !mEl || !sEl) return;

    if (flashSaleInterval) clearInterval(flashSaleInterval);

    flashSaleInterval = setInterval(() => {
        if (remainingSeconds <= 0) {
            remainingSeconds = 3 * 3600;
        }
        remainingSeconds--;
        const hours = Math.floor(remainingSeconds / 3600);
        const mins = Math.floor((remainingSeconds % 3600) / 60);
        const secs = remainingSeconds % 60;

        hEl.innerText = String(hours).padStart(2, '0');
        mEl.innerText = String(mins).padStart(2, '0');
        sEl.innerText = String(secs).padStart(2, '0');
    }, 1000);
}

// --- 4. CHECKOUT 15-MINUTE RESERVATION TIMER (NÂNG CAO 5.1) ---
function startReservationTimer() {
    const timerEl = document.getElementById('reservation-timer');
    if (!timerEl) return;

    let timeLeft = 15 * 60; // 15 mins
    if (reservationInterval) clearInterval(reservationInterval);

    function update() {
        const m = Math.floor(timeLeft / 60);
        const s = timeLeft % 60;
        timerEl.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
        if (timeLeft <= 0) {
            clearInterval(reservationInterval);
            alert('Thời gian giữ chỗ hoa tươi đã hết (15 phút). Vui lòng đặt lại đơn hàng!');
            closeModal('checkout-modal');
        }
        timeLeft--;
    }
    update();
    reservationInterval = setInterval(update, 1000);
}

// --- 5. PDP DYNAMIC PRICE WITH ADD-ONS COMBO (NÂNG CAO 3.1 & 4.3) ---
function calculatePdpPrice() {
    const p = marketplaceProducts.find(prod => prod.id === currentPdpProductId);
    if (!p) return { finalPrice: 0, addons: [] };

    let base = calculateFlowerPrice(p.price, p.rarity, currentPdpSelectedSize);
    let addonSum = 0;
    const addons = [];

    const cbThiep = document.getElementById('addon-thiep');
    const cbBear = document.getElementById('addon-bear');
    const cbDuong = document.getElementById('addon-duong');
    const cbSocola = document.getElementById('addon-socola');

    if (cbThiep && cbThiep.checked) { addonSum += 20000; addons.push('Thiệp gỗ laser cao cấp (+20k)'); }
    if (cbBear && cbBear.checked) { addonSum += 45000; addons.push('Gấu bông tốt nghiệp mini (+45k)'); }
    if (cbDuong && cbDuong.checked) { addonSum += 15000; addons.push('Gói dưỡng Chrysal (+15k)'); }
    if (cbSocola && cbSocola.checked) { addonSum += 80000; addons.push('Hộp socola Ferrero Rocher (+80k)'); }

    const finalPrice = base + addonSum;
    const oldPrice = p.oldPrice ? (calculateFlowerPrice(p.oldPrice, p.rarity, currentPdpSelectedSize) + addonSum) : Math.round(finalPrice * 1.25);
    const savePercent = Math.round(((oldPrice - finalPrice) / oldPrice) * 100);

    const priceEl = document.getElementById('pdp-product-price');
    const oldPriceEl = document.getElementById('pdp-product-old-price');
    const saveTag = document.getElementById('pdp-save-tag');

    if (priceEl) priceEl.innerText = formatCurrency(finalPrice);
    if (oldPriceEl) oldPriceEl.innerText = formatCurrency(oldPrice);
    if (saveTag) saveTag.innerText = `Tiết Kiệm ${savePercent}%`;

    return { finalPrice, addons };
}

// --- 6. SMART RECOMMENDATIONS IN PDP (NÂNG CAO 4.3) ---
function renderPdpRecommendations(currentProdId) {
    const container = document.getElementById('pdp-recommendations-container');
    if (!container) return;

    const currentP = marketplaceProducts.find(p => p.id === currentProdId);
    if (!currentP) return;

    const recs = marketplaceProducts.filter(p => p.id !== currentProdId && (p.category === currentP.category || p.vendorId === currentP.vendorId)).slice(0, 4);

    container.innerHTML = recs.map(p => `
        <div style="background:#fff; border:1px solid #f1f5f9; border-radius:10px; overflow:hidden; cursor:pointer; transition:transform 0.2s;" onclick="navigateTo('product', { productId: '${p.id}' })">
            <img src="${p.image}" style="width:100%; height:130px; object-fit:cover;" onerror="this.src='assets/images/flower_1.png'">
            <div style="padding:10px;">
                <div style="font-weight:700; font-size:12px; color:#1e293b; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.title}</div>
                <div style="color:#e11d48; font-weight:800; font-size:13px; margin-top:4px;">${formatCurrency(p.price)}</div>
                <div style="font-size:11px; color:#64748b; margin-top:2px;">⭐ ${p.rating} | Đã bán ${p.soldCount}</div>
            </div>
        </div>
    `).join('');
}

// --- 7. CHECKOUT VOUCHER APPLICATION & REALTIME TOTAL RECALCULATION (REQUIREMENT 9) ---
function applyCheckoutVoucher() {
    const input = document.getElementById('co-voucher-input');
    const code = input ? input.value.trim().toUpperCase() : '';
    if (!code) {
        showToast('Vui lòng nhập mã voucher!');
        return;
    }
    applyCheckoutVoucherCode(code);
}

function applyCheckoutVoucherCode(code) {
    code = code.trim().toUpperCase();
    const input = document.getElementById('co-voucher-input');
    if (input) input.value = code;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const statusEl = document.getElementById('co-voucher-status');

    if (code === 'HIULYNEW10') {
        platformVoucher = code;
        if (statusEl) {
            statusEl.style.display = 'block';
            statusEl.style.color = '#16a34a';
            statusEl.innerText = '✅ Đã áp dụng mã HIULYNEW10: Giảm 10% toàn sàn!';
        }
        showToast('🎉 Áp dụng mã HIULYNEW10: Giảm 10% thành công!');
    } else if (code === 'FREESHIP50K') {
        if (subtotal < 499000) {
            if (statusEl) {
                statusEl.style.display = 'block';
                statusEl.style.color = '#e11d48';
                statusEl.innerText = '⚠️ Mã FREESHIP50K chỉ áp dụng cho đơn từ 499.000đ!';
            }
            showToast('⚠️ Mã FREESHIP50K yêu cầu đơn hoa từ 499k!');
            return;
        }
        platformVoucher = code;
        if (statusEl) {
            statusEl.style.display = 'block';
            statusEl.style.color = '#16a34a';
            statusEl.innerText = '✅ Đã áp dụng mã FREESHIP50K: Miễn phí giao hỏa tốc tối đa 50k!';
        }
        showToast('🎉 Áp dụng mã FREESHIP50K thành công!');
    } else if (code === 'HOA50K') {
        platformVoucher = code;
        if (statusEl) {
            statusEl.style.display = 'block';
            statusEl.style.color = '#16a34a';
            statusEl.innerText = '✅ Đã áp dụng mã HOA50K: Giảm trực tiếp 50.000đ!';
        }
        showToast('🎉 Áp dụng mã HOA50K thành công!');
    } else {
        if (statusEl) {
            statusEl.style.display = 'block';
            statusEl.style.color = '#e11d48';
            statusEl.innerText = '❌ Mã voucher không tồn tại hoặc đã hết hạn!';
        }
        showToast('❌ Mã voucher không hợp lệ!');
        return;
    }

    calculateCheckoutFinalAmount();
}

function calculateCheckoutFinalAmount() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let voucherDisc = 0;
    let shippingFee = 25000;

    if (platformVoucher === 'HIULYNEW10') {
        voucherDisc = Math.round(subtotal * 0.1);
    } else if (platformVoucher === 'FREESHIP50K') {
        voucherDisc = 50000;
        shippingFee = 0;
    } else if (platformVoucher === 'HOA50K') {
        voucherDisc = 50000;
    }

    const loyaltyCb = document.getElementById('co-use-loyalty-pts') || document.getElementById('use-loyalty-points');
    const loyaltyDisc = (loyaltyCb && loyaltyCb.checked) ? 25000 : 0;

    const rowLoyalty = document.getElementById('row-loyalty-discount');
    if (rowLoyalty) rowLoyalty.style.display = loyaltyDisc > 0 ? 'flex' : 'none';

    const finalTotal = Math.max(0, subtotal + shippingFee - voucherDisc - loyaltyDisc);

    // Update Checkout UI elements (handling both sets of IDs for full compatibility)
    const subEl = document.getElementById('co-subtotal-text') || document.getElementById('co-subtotal-val');
    const vEl = document.getElementById('co-voucher-discount-text') || document.getElementById('co-voucher-discount');
    const shipEl = document.getElementById('co-shipping-fee-text');
    const ptsEl = document.getElementById('co-points-discount-text');
    const finalEl = document.getElementById('co-total-final') || document.getElementById('co-final-total');
    const vqEl = document.getElementById('vq-amount');

    if (subEl) subEl.innerText = formatCurrency(subtotal);
    if (vEl) vEl.innerText = `-${formatCurrency(voucherDisc)}`;
    if (shipEl) shipEl.innerText = formatCurrency(shippingFee);
    if (ptsEl) ptsEl.innerText = `-${formatCurrency(loyaltyDisc)}`;
    if (finalEl) finalEl.innerText = formatCurrency(finalTotal);
    if (vqEl) vqEl.innerText = formatCurrency(finalTotal);

    const memoEl = document.getElementById('vq-memo');
    const orderNo = memoEl ? memoEl.innerText : 'HL-ORD-1001';
    const qrUrl = `https://img.vietqr.io/image/MB-999988886666-compact2.png?amount=${finalTotal}&addInfo=${orderNo}&accountName=HIULY%20MARKETPLACE`;
    const qrImg = document.getElementById('vietqr-img');
    if (qrImg) qrImg.src = qrUrl;

    return finalTotal;
}

// --- 8. VAT ELECTRONIC INVOICE (NÂNG CAO 5.3) ---
function openVatInvoiceModal(subOrderId) {
    const o = subOrders.find(ord => ord.id === subOrderId);
    if (!o) return;

    document.getElementById('vat-inv-no').innerText = 'VAT-' + o.id.replace('HL-', '');
    document.getElementById('vat-inv-date').innerText = o.createdAt || new Date().toISOString().split('T')[0];
    document.getElementById('vat-cust-name').innerText = o.customerName;
    document.getElementById('vat-cust-phone').innerText = o.phone;
    document.getElementById('vat-cust-address').innerText = o.address;

    const itemsContainer = document.getElementById('vat-inv-items');
    if (itemsContainer) {
        itemsContainer.innerHTML = o.items.map((it, idx) => `
            <tr>
                <td style="padding:8px; border:1px solid #e2e8f0; text-align:center;">${idx + 1}</td>
                <td style="padding:8px; border:1px solid #e2e8f0;">${it.title}</td>
                <td style="padding:8px; border:1px solid #e2e8f0; text-align:center;">Bó</td>
                <td style="padding:8px; border:1px solid #e2e8f0; text-align:center;">${it.qty}</td>
                <td style="padding:8px; border:1px solid #e2e8f0; text-align:right;">${formatCurrency(it.price)}</td>
                <td style="padding:8px; border:1px solid #e2e8f0; text-align:right;">${formatCurrency(it.price * it.qty)}</td>
            </tr>
        `).join('');
    }

    const preTax = Math.round(o.subtotal / 1.08);
    const tax = o.subtotal - preTax;

    document.getElementById('vat-inv-subtotal').innerText = formatCurrency(preTax);
    document.getElementById('vat-inv-tax').innerText = formatCurrency(tax);
    document.getElementById('vat-inv-total').innerText = formatCurrency(o.subtotal);

    document.getElementById('vat-invoice-modal').classList.remove('hidden');
}

function printVatInvoice() {
    window.print();
}

// --- 9. REFUND PROCESS (NÂNG CAO 5.2 - ĐỔI TRẢ & HOÀN TIỀN 100%) ---
function handleRequestRefund(subOrderId) {
    const o = subOrders.find(ord => ord.id === subOrderId);
    if (!o) return;

    const reason = prompt('Vui lòng nhập lý do yêu cầu trả hàng / hoàn tiền 100% (Ví dụ: Hoa không đúng mẫu cam kết, dập nát cánh, giao trễ > 60 phút):');
    if (reason === null) return;

    o.status = 'tra_hang_hoan_tien';
    o.statusText = '🔄 Yêu Cầu Hoàn Tiền (Đang thẩm định)';
    o.refundReason = reason;
    saveState();
    showToast(`Đã gửi yêu cầu hoàn tiền 100% cho đơn ${subOrderId}. Ban quản trị HIULY cam kết xử lý trong 15 phút!`);
    openMyOrdersModal();
}

// --- 10. GDPR & NGHỊ ĐỊNH 13/2023/NĐ-CP (NÂNG CAO 10.1 - PHÁP LÝ & QUYỀN RIÊNG TƯ) ---
function openPrivacyModal() {
    document.getElementById('privacy-gdpr-modal').classList.remove('hidden');
}

function exportMyUserData() {
    const data = {
        platform: 'HIULY Flower Marketplace',
        user: currentUser,
        orders: subOrders.filter(o => o.phone === (currentUser ? currentUser.phone : '')),
        wishlist: wishlist,
        timestamp: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hiuly_privacy_data_${currentUser ? currentUser.phone : 'guest'}.json`;
    a.click();
    showToast('Đã trích xuất và tải xuống dữ liệu cá nhân theo NĐ 13/2023/NĐ-CP!');
}

function requestDeleteMyData() {
    if (confirm('CẢNH BÁO: Bạn có chắc chắn muốn xóa toàn bộ dữ liệu tài khoản, lịch sử mua hàng hoa và điểm tích lũy khỏi hệ thống HIULY? Thao tác này không thể hoàn tác!')) {
        currentUser = null;
        cart = [];
        wishlist = [];
        localStorage.removeItem('hiuly_current_user');
        localStorage.removeItem('hiuly_cart');
        localStorage.removeItem('hiuly_wishlist');
        closeModal('privacy-gdpr-modal');
        updateAuthUI();
        updateWishlistBadge();
        updateCartBadge();
        showToast('Toàn bộ thông tin cá nhân của bạn đã được xóa vĩnh viễn theo quyền lãng quên!');
    }
}

// --- 11. NOTIFICATION DROPDOWN ---
function toggleNotifDropdown() {
    const dropdown = document.getElementById('notif-dropdown');
    if (!dropdown) return;
    dropdown.classList.toggle('hidden');
}

function markAllNotifsRead() {
    const dot = document.getElementById('notif-unread-dot');
    if (dot) dot.style.display = 'none';
    showToast('Đã đánh dấu tất cả thông báo là đã đọc!');
}

// --- 12. CART ABANDONMENT RECOVERY (NÂNG CAO 4.3) ---
let cartAbandonmentFired = false;
function checkCartAbandonment() {
    if (cartAbandonmentFired) return;
    setTimeout(() => {
        if (cart.length > 0 && !cartAbandonmentFired) {
            cartAbandonmentFired = true;
            showToast('🔔 Bạn còn bó hoa tươi tuyệt đẹp trong giỏ hàng! Nhập mã HIULYNEW10 để được giảm ngay 10%!');
        }
    }, 35000);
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

    // Uncheck add-ons
    document.querySelectorAll('.pdp-addon-checkbox').forEach(cb => cb.checked = false);

    // Reset size buttons & price
    selectFlowerSize('standard');
    calculatePdpPrice();

    // Reset qty
    const qtyInput = document.getElementById('pdp-qty-input');
    if (qtyInput) qtyInput.value = 1;

    // Recommendations & Wishlist State
    renderPdpRecommendations(enriched.id);
    updatePdpWishlistButton(enriched.id);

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
    const { finalPrice, addons } = calculatePdpPrice();
    addToCart(currentPdpProductId, qty, msg, currentPdpSelectedSize, addons, finalPrice);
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
    // BUG 5 FIX: kiểm tra user có đơn hàng hoàn thành với sản phẩm này không
    if (!currentUser) {
        showToast('⚠️ Vui lòng đăng nhập để đánh giá sản phẩm!');
        return;
    }
    const hasCompletedOrder = subOrders.some(o =>
        (o.phone === currentUser.phone || o.customerEmail === currentUser.email) &&
        o.status === 'wc-completed' &&
        o.items && o.items.some(i => i.id === currentPdpProductId)
    );
    if (!hasCompletedOrder) {
        showToast('⚠️ Bạn chỉ có thể đánh giá sản phẩm sau khi đã mua và nhận hàng thành công!');
        return;
    }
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
    if (!currentUser || currentUser.role !== 'vendor') {
        openVendorRegistrationModal();
        return;
    }
    const vId = currentUser.vendorId;
    let v = VENDORS.find(vnd => vnd.id === vId);
    if (!v) {
        v = {
            id: vId || ('vnd-usr-' + Date.now()),
            shopName: 'Tiệm Hoa của ' + (currentUser.name || 'tôi'),
            slug: 'tiem-hoa-' + Date.now(),
            address: 'Hà Nội',
            walletBalance: 0,
            walletPending: 0
        };
        currentUser.vendorId = v.id;
        VENDORS.push(v);
        saveState();
    }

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

        // Price range filter
        const priceFilter = document.getElementById('price-range-select') ? document.getElementById('price-range-select').value : 'all';
        if (priceFilter === 'under200' && p.price >= 200000) return false;
        if (priceFilter === '200-500' && (p.price < 200000 || p.price > 500000)) return false;
        if (priceFilter === '500-1000' && (p.price < 500000 || p.price > 1000000)) return false;
        if (priceFilter === 'over1000' && p.price <= 1000000) return false;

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

function addToCart(productId, qty = 1, cardMsg = '', size = 'standard', addons = [], customPrice = null) {
    const prod = marketplaceProducts.find(p => p.id === productId);
    if (!prod) return;

    const calculatedPrice = customPrice !== null ? customPrice : calculateFlowerPrice(prod.price, prod.rarity, size);
    const addonSuffix = addons.length > 0 ? ('-' + addons.length) : '';
    const cartItemId = `${productId}-${size}${addonSuffix}`;

    const existing = cart.find(item => item.cartItemId === cartItemId);
    if (existing) {
        existing.qty += qty;
        if (cardMsg) existing.cardMsg = cardMsg;
    } else {
        const itemTitle = addons.length > 0 ? `${prod.title} (Kèm combo: ${addons.join(', ')})` : prod.title;
        cart.push({
            ...prod,
            title: itemTitle,
            cartItemId,
            price: calculatedPrice,
            size,
            qty,
            cardMsg,
            addons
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
    startReservationTimer();
    calculateCheckoutFinalAmount();
    if (window.lucide) lucide.createIcons();
}

function handlePlaceOrder(event) {
    event.preventDefault();

    const consentCb = document.getElementById('co-consent-checkbox') || document.getElementById('co-agree-terms');
    if (consentCb && !consentCb.checked) {
        alert('Vui lòng tích đồng ý với Chính sách bảo mật & bảo vệ dữ liệu cá nhân (Nghị định 13/2023/NĐ-CP) để hoàn tất đơn hàng!');
        return;
    }

    const name = document.getElementById('co-name').value;
    const phone = document.getElementById('co-phone').value;
    const address = document.getElementById('co-address').value;
    const date = document.getElementById('co-date').value;
    const time = document.getElementById('co-time').value;
    const cardMsg = document.getElementById('co-card-msg').value;

    const parentOrderId = document.getElementById('vq-memo').innerText;

    // Deduct stock for all ordered flower products (Requirement 8: Tự cập nhật số tồn kho)
    cart.forEach(item => {
        const prodId = item.id || (item.cartItemId ? item.cartItemId.split('-')[0] : null);
        const prod = marketplaceProducts.find(p => p.id === prodId || p.title === item.title);
        if (prod) {
            prod.stock = Math.max(0, (prod.stock !== undefined ? prod.stock : 20) - item.qty);
            if (prod.stock === 0) {
                prod.inStock = false;
            }
        }
    });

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
            customerEmail: currentUser ? currentUser.email : '',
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
            hasReviewed: false,
            createdAt: new Date().toLocaleString('vi-VN')
        };

        subOrders.unshift(subOrder);
        createdSuborders.push(subOrder);
        v.walletPending = (v.walletPending || 0) + netVendor;
        subIndex++;
    }

    cart = [];
    saveState();
    updateCartBadge();
    renderProducts(); // Refresh catalog with updated stocks
    closeModal('checkout-modal');

    alert(`🎉 ĐẶT HOA THÀNH CÔNG!\nMã đơn mẹ: ${parentOrderId}\nĐơn hàng đã được tách tự động cho ${createdSuborders.length} tiệm hoa phụ trách.`);
    openMyOrdersModal();
}

function updateSubOrderStatus(subOrderId, newStatus) {
    const o = subOrders.find(ord => ord.id === subOrderId);
    if (!o) return;
    const oldStatus = o.status;
    o.status = newStatus;
    if (newStatus === 'wc-crafting-flowers') o.statusText = '🌸 Đang cắm hoa';
    if (newStatus === 'wc-packed-flowers') o.statusText = '📦 Đã đóng gói';
    if (newStatus === 'wc-delivering-flowers') o.statusText = '🛵 Đang giao hỏa tốc';
    if (newStatus === 'wc-completed') o.statusText = '✅ Giao thành công';
    if (newStatus === 'tra_hang_hoan_tien') o.statusText = '🔄 Trả hàng / Hoàn tiền';

    // Auto settlement to vendor wallet upon delivery completion
    if (newStatus === 'wc-completed' && oldStatus !== 'wc-completed') {
        const v = VENDORS.find(vnd => vnd.id === o.vendorId);
        if (v) {
            v.walletPending = Math.max(0, (v.walletPending || 0) - o.vendorNet);
            v.walletBalance = (v.walletBalance || 0) + o.vendorNet;
        }
    }

    saveState();
    renderSellerCenterView();
    if (!document.getElementById('my-orders-modal').classList.contains('hidden')) {
        openMyOrdersModal(currentMyOrdersFilterTab);
    }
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
    const name = document.getElementById('reg-name').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const pass = document.getElementById('reg-password').value;
    const isFloristCheck = document.getElementById('reg-is-florist').checked;

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        alert('Email này đã tồn tại! Vui lòng chọn Đăng Nhập.');
        return;
    }

    let newVendorId = null;
    if (isFloristCheck) {
        newVendorId = 'vnd-usr-' + Date.now();
        const newVendor = {
            id: newVendorId,
            shopName: 'Tiệm Hoa của ' + name,
            slug: 'tiem-hoa-' + Date.now(),
            badge: 'favorite',
            badgeText: 'TIỆM MỚI',
            rating: 5.0,
            soldCount: 0,
            chatResponseRate: 100,
            districtKey: 'hoankiem',
            districtName: 'Hoàn Kiếm, Hà Nội',
            lat: 21.0285,
            lng: 105.8542,
            address: 'Số 1 Phố Tràng Tiền, Hoàn Kiếm, Hà Nội',
            avatar: 'assets/images/flower_1.png',
            banner: 'assets/images/QAIE7805.WEBP',
            bio: `Tiệm hoa tươi của ${name} - Cam kết 100% hoa tươi cắm mới trong ngày giao hỏa tốc.`,
            commissionRate: 8.0,
            walletBalance: 0,
            walletPending: 0,
            bankName: 'Vietcombank',
            bankAccountNo: '0000000000',
            bankAccountName: name,
            cccd: ''
        };
        VENDORS.push(newVendor);
    }

    const newUser = {
        id: 'usr-' + Date.now(),
        name,
        email,
        phone,
        password: pass,
        role: isFloristCheck ? 'vendor' : 'buyer',
        vendorId: newVendorId,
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

    const shopName = document.getElementById('vreg-shop-name').value.trim();
    const districtKey = document.getElementById('vreg-district') ? document.getElementById('vreg-district').value : 'hoankiem';
    const cccd = document.getElementById('vreg-cccd') ? document.getElementById('vreg-cccd').value.trim() : '';
    const bankName = document.getElementById('vreg-bank') ? document.getElementById('vreg-bank').value.trim() : '';
    const bankAccountNo = document.getElementById('vreg-acc-no') ? document.getElementById('vreg-acc-no').value.trim() : '';

    const regionInfo = HANOI_REGIONS[districtKey] || { name: 'Hà Nội', lat: 21.0285, lng: 105.8542 };
    const newVendorId = 'vnd-usr-' + Date.now();

    currentUser.role = 'vendor';
    currentUser.vendorId = newVendorId;

    // Create a complete, independent vendor object for this user (Requirement 7: Không vào trang Ad sẵn có)
    const newVendor = {
        id: newVendorId,
        shopName: shopName,
        slug: removeVietnameseTones(shopName).replace(/\s+/g, '-'),
        badge: 'favorite',
        badgeText: 'TIỆM MỚI',
        rating: 5.0,
        soldCount: 0,
        chatResponseRate: 100,
        districtKey: districtKey,
        districtName: regionInfo.name,
        lat: regionInfo.lat,
        lng: regionInfo.lng,
        address: `Khu vực ${regionInfo.name}`,
        avatar: 'assets/images/flower_1.png',
        banner: 'assets/images/QAIE7805.WEBP',
        bio: `Tiệm hoa tươi ${shopName} - Phục vụ hoa nghệ thuật giao hỏa tốc tại ${regionInfo.name}.`,
        commissionRate: 8.0,
        walletBalance: 0,
        walletPending: 0,
        bankName: bankName,
        bankAccountNo: bankAccountNo,
        bankAccountName: currentUser.name,
        cccd: cccd
    };
    VENDORS.push(newVendor);

    saveState();
    updateAuthUI();
    closeModal('vendor-register-modal');
    showToast(`🎉 CHÚC MỪNG! Gian hàng "${shopName}" đã được kích hoạt thành công.`);
    openSellerCenter();
}

// =============================================================================
// MY ORDERS & SHOPEE-STYLE VISUAL JOURNEY TRACKING (REQUIREMENT 4 & 5)
// =============================================================================
function filterMyOrdersTab(status) {
    currentMyOrdersFilterTab = status;
    document.querySelectorAll('.orders-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === status);
    });
    openMyOrdersModal(status);
}

function openMyOrdersModal(statusFilter = currentMyOrdersFilterTab || 'all') {
    if (!requireAuth()) return;
    const container = document.getElementById('my-orders-list-container');
    if (!container) return;

    currentMyOrdersFilterTab = statusFilter;

    // Filter strictly by current logged-in user (Requirement 4: User chỉ thấy đơn của mình)
    const userOrders = subOrders.filter(o => {
        if (!currentUser) return false;
        return (currentUser.phone && o.phone === currentUser.phone) ||
               (currentUser.email && o.customerEmail === currentUser.email) ||
               (currentUser.name && o.customerName === currentUser.name);
    });

    // Update Tab Badges
    const cntAll = userOrders.length;
    const cntCrafting = userOrders.filter(o => o.status === 'wc-crafting-flowers').length;
    const cntPacked = userOrders.filter(o => o.status === 'wc-packed-flowers').length;
    const cntDelivering = userOrders.filter(o => o.status === 'wc-delivering-flowers').length;
    const cntCompleted = userOrders.filter(o => o.status === 'wc-completed').length;
    const cntRefund = userOrders.filter(o => o.status === 'tra_hang_hoan_tien').length;

    const elAll = document.getElementById('tab-cnt-all'); if (elAll) elAll.innerText = cntAll;
    const elCraft = document.getElementById('tab-cnt-crafting'); if (elCraft) elCraft.innerText = cntCrafting;
    const elPack = document.getElementById('tab-cnt-packed'); if (elPack) elPack.innerText = cntPacked;
    const elDeliv = document.getElementById('tab-cnt-delivering'); if (elDeliv) elDeliv.innerText = cntDelivering;
    const elComp = document.getElementById('tab-cnt-completed'); if (elComp) elComp.innerText = cntCompleted;
    const elRef = document.getElementById('tab-cnt-refund'); if (elRef) elRef.innerText = cntRefund;

    document.querySelectorAll('.orders-tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === statusFilter);
    });

    let displayOrders = userOrders;
    if (statusFilter !== 'all') {
        displayOrders = userOrders.filter(o => o.status === statusFilter);
    }

    if (displayOrders.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:48px 20px;">
                <div style="font-size:52px; margin-bottom:12px;">🌸</div>
                <h4 style="font-size:16px; color:#1e293b; margin:0 0 6px 0;">Không có đơn hàng nào trong mục này</h4>
                <p style="color:#64748b; font-size:13px; margin:0 0 16px 0;">Hãy khám phá các mẫu hoa tươi nghệ thuật hỏa tốc ngay hôm nay!</p>
                <button type="button" class="btn-primary" style="padding:10px 24px;" onclick="closeModal('my-orders-modal'); navigateTo('home');">
                    🌹 Khám Phá Hoa Tươi Ngay
                </button>
            </div>`;
    } else {
        container.innerHTML = displayOrders.map(o => {
            const steps = [
                { key: 'wc-crafting-flowers', label: '🌸 Đang cắm hoa', icon: '1' },
                { key: 'wc-packed-flowers', label: '📦 Đã đóng gói', icon: '2' },
                { key: 'wc-delivering-flowers', label: '🛵 Đang giao', icon: '3' },
                { key: 'wc-completed', label: '✅ Hoàn thành', icon: '4' }
            ];

            const currentIdx = steps.findIndex(s => s.key === o.status);
            const activeStep = currentIdx >= 0 ? currentIdx : 0;
            const progressWidth = (activeStep / 3) * 100;

            const stepperHtml = `
                <div class="shopee-stepper">
                    <div class="shopee-stepper-progress" style="width: ${progressWidth}%;"></div>
                    ${steps.map((st, i) => `
                        <div class="stepper-node ${i <= activeStep ? (i === activeStep ? 'active' : 'done') : ''}">
                            <div class="stepper-circle">${i < activeStep ? '✓' : st.icon}</div>
                            <span>${st.label}</span>
                        </div>
                    `).join('')}
                </div>
            `;

            const reviewBtn = (o.status === 'wc-completed')
                ? (o.hasReviewed
                    ? `<span style="display:inline-flex; align-items:center; gap:4px; color:#15803d; font-size:12px; font-weight:700; background:#dcfce7; padding:4px 10px; border-radius:12px;">✅ Đã đánh giá</span>`
                    : `<button type="button" class="btn-primary" style="font-size:12px; padding:6px 14px;" onclick="openOrderReviewModal('${o.id}')">⭐ Viết Đánh Giá</button>`)
                : '';

            const refundBtn = (o.status !== 'wc-completed' && o.status !== 'tra_hang_hoan_tien')
                ? `<button type="button" class="btn-secondary" style="font-size:12px; padding:6px 12px;" onclick="handleRequestRefund('${o.id}')">🔄 Hoàn Tiền</button>`
                : '';

            const vatBtn = `<button type="button" class="btn-secondary" style="font-size:12px; padding:6px 12px;" onclick="openVatInvoiceModal('${o.id}')">🧾 In Hóa Đơn</button>`;

            return `
            <div style="background:#ffffff; border:1px solid #e2e8f0; padding:18px; border-radius:14px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
                <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:12px; border-bottom:1px solid #f1f5f9; padding-bottom:10px; flex-wrap:wrap; gap:8px;">
                    <div>
                        <div style="display:flex; align-items:center; gap:8px;">
                            <strong style="color:#e11d48; font-size:15px;">Đơn #${o.id}</strong>
                            <span class="badge-mall" style="font-size:10px;">${o.shopName}</span>
                        </div>
                        <small style="color:#94a3b8; font-size:11px;">Thời gian đặt: ${o.createdAt || 'Hôm nay'}</small>
                    </div>
                    <span class="status-badge-flower" style="background:${o.status==='wc-completed'?'#dcfce7':o.status==='wc-delivering-flowers'?'#dbeafe':'#fff1f2'}; color:${o.status==='wc-completed'?'#15803d':o.status==='wc-delivering-flowers'?'#1d4ed8':'#be185d'}; font-weight:700; padding:4px 12px; border-radius:20px; font-size:12px;">
                        ${o.statusText}
                    </span>
                </div>

                ${o.status !== 'tra_hang_hoan_tien' ? stepperHtml : `<div style="background:#fff1f2; border:1px solid #fecdd3; border-radius:8px; padding:8px 12px; font-size:12px; color:#be185d; margin:10px 0;"><strong>Yêu cầu hoàn tiền:</strong> ${o.refundReason || 'Đang thẩm định giải quyết trong 15 phút'}</div>`}

                <div style="font-size:13px; color:#334155; margin:10px 0; background:#f8fafc; border-radius:8px; padding:10px;">
                    <div><strong>👤 Người nhận:</strong> ${o.customerName} - ${o.phone}</div>
                    <div><strong>📅 Hẹn giao:</strong> ${o.deliveryDate} (${o.deliveryTime})</div>
                    <div><strong>📍 Địa chỉ:</strong> ${o.address || 'Hà Nội'}</div>
                    ${o.cardMsg ? `<div style="color:#be185d; font-style:italic; margin-top:4px;">💌 Thiệp mừng: "${o.cardMsg}"</div>` : ''}
                </div>

                <div style="margin:12px 0;">
                    ${o.items.map(i => `
                        <div style="display:flex; align-items:center; justify-content:space-between; font-size:13px; padding:4px 0; border-bottom:1px dashed #f1f5f9;">
                            <span>• <strong>${i.title}</strong> (x${i.qty})</span>
                            <strong style="color:#e11d48;">${formatCurrency(i.price * i.qty)}</strong>
                        </div>
                    `).join('')}
                </div>

                <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #f1f5f9; padding-top:12px; flex-wrap:wrap; gap:8px;">
                    <div style="display:flex; gap:8px; flex-wrap:wrap;">
                        <button type="button" class="btn-visit-shop-sm" onclick="handleChatClick('${o.vendorId}')">💬 Chat Tiệm</button>
                        ${reviewBtn}
                        ${refundBtn}
                        ${vatBtn}
                    </div>
                    <div style="text-align:right;">
                        <span style="font-size:12px; color:#64748b;">Tổng thanh toán: </span>
                        <strong style="font-size:17px; color:#e11d48;">${formatCurrency(o.subtotal)}</strong>
                    </div>
                </div>
            </div>`;
        }).join('');
    }

    document.getElementById('my-orders-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

// =============================================================================
// DEDICATED ORDER REVIEW MODAL (REQUIREMENT 6: ĐÁNH GIÁ SAU KHI MUA HÀNG)
// =============================================================================
function openOrderReviewModal(orderId) {
    const o = subOrders.find(ord => ord.id === orderId);
    if (!o) return;
    if (o.status !== 'wc-completed') {
        showToast('⚠️ Bạn chỉ có thể đánh giá sau khi đơn hàng được giao thành công!');
        return;
    }

    document.getElementById('rev-order-id').value = orderId;
    const firstItem = o.items && o.items[0] ? o.items[0] : { id: 'fl-001', title: 'Hoa Tươi' };
    const prodId = firstItem.id || 'fl-001';
    document.getElementById('rev-product-id').value = prodId;
    document.getElementById('review-order-subtitle').innerText = `Mã đơn hàng: ${o.id} • Tiệm hoa: ${o.shopName}`;

    const prod = marketplaceProducts.find(p => p.id === prodId || p.title === firstItem.title) || firstItem;
    const previewBox = document.getElementById('review-product-preview');
    if (previewBox) {
        previewBox.innerHTML = `
            <img src="${prod.image || 'assets/images/flower_1.png'}" style="width:50px; height:50px; border-radius:8px; object-fit:cover;">
            <div>
                <strong style="font-size:13px; color:#0f172a; display:block;">${prod.title}</strong>
                <small style="color:#64748b; font-size:11px;">Phân loại: ${firstItem.size || 'Tiêu chuẩn'} • Số lượng: ${firstItem.qty || 1}</small>
            </div>
        `;
    }

    setOrderReviewStar(5);
    document.getElementById('order-rev-comment').value = '';
    document.getElementById('order-review-modal').classList.remove('hidden');
}

function setOrderReviewStar(star) {
    currentOrderReviewStar = star;
    const btns = document.querySelectorAll('#order-star-picker .review-star-btn');
    btns.forEach((btn, idx) => {
        btn.classList.toggle('active', idx < star);
    });
    const labels = [
        '1/5 Sao - Rất tệ',
        '2/5 Sao - Chưa hài lòng',
        '3/5 Sao - Bình thường',
        '4/5 Sao - Hài lòng',
        '5/5 Sao - Cực kỳ hài lòng & hoa rất tươi!'
    ];
    const textEl = document.getElementById('order-star-text');
    if (textEl) textEl.innerText = labels[star - 1] || `${star}/5 Sao`;
}

function handleOrderReviewSubmit(e) {
    e.preventDefault();
    const orderId = document.getElementById('rev-order-id').value;
    const prodId = document.getElementById('rev-product-id').value;
    const comment = document.getElementById('order-rev-comment').value.trim();
    const photo = document.getElementById('order-rev-photo').value;

    const o = subOrders.find(ord => ord.id === orderId);
    if (!o) return;

    o.hasReviewed = true;

    // Add review to verified reviews list
    const prod = marketplaceProducts.find(p => p.id === prodId) || {};
    if (!productReviews[prodId]) {
        productReviews[prodId] = (typeof getDefaultReviewsForProduct === 'function') 
            ? getDefaultReviewsForProduct(prod) 
            : [];
    }

    const newRev = {
        id: 'rev-' + Date.now(),
        author: currentUser ? currentUser.name : o.customerName,
        rating: currentOrderReviewStar,
        date: 'Vừa xong',
        comment: comment,
        variant: (o.items && o.items[0] && o.items[0].size) || 'Tiêu Chuẩn',
        photos: photo ? [photo] : ['assets/images/flower_1.png'],
        likes: 0
    };
    productReviews[prodId].unshift(newRev);

    // Recalculate product rating
    if (prod) {
        const total = productReviews[prodId].length;
        const avg = productReviews[prodId].reduce((sum, r) => sum + r.rating, 0) / (total || 1);
        prod.rating = parseFloat(avg.toFixed(1));
    }

    saveState();
    closeModal('order-review-modal');
    showToast('🎉 Cảm ơn bạn! Đánh giá đã được đăng thành công và cộng 10.000 điểm thưởng!');

    // Refresh My Orders view
    openMyOrdersModal(currentMyOrdersFilterTab);

    // If viewing PDP, refresh reviews
    if (currentView === 'product') {
        renderProductReviews(prodId);
    }
}

function checkPdpReviewEligibility() {
    if (!currentUser) {
        openAuthModal('login');
        showToast('Vui lòng đăng nhập để kiểm tra đơn hàng!');
        return;
    }
    openMyOrdersModal('wc-completed');
}

// =============================================================================
// ISOLATED PER-SHOP AI CHAT ENGINE (REQUIREMENT 1 & 2)
// =============================================================================
function handleChatClick(vendorId) {
    if (!requireAuth()) return;
    openFloristChat(vendorId);
}

function openFloristChat(vendorId) {
    const v = VENDORS.find(vnd => vnd.id === vendorId) || VENDORS[0];
    currentChatVendor = v;

    const titleEl = document.getElementById('chat-shop-title');
    const avatarEl = document.getElementById('chat-shop-avatar');
    if (titleEl) titleEl.innerText = v.shopName;
    if (avatarEl) avatarEl.innerHTML = `<img src="${v.avatar}" style="width:24px; height:24px; border-radius:50%; object-fit:cover;">`;

    // Render persistent chat history for THIS vendor only (Requirement 2: Cách ly chat giữa các shop)
    renderChatMessages(v.id);

    document.getElementById('florist-chat-modal').classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
}

function renderChatMessages(vendorId) {
    const container = document.getElementById('chat-messages-container');
    if (!container) return;

    // YÊU CẦU: Bot chỉ được phép gửi lời chào tự động đúng 1 lần duy nhất khi mở khung chat
    if (!chatHistories[vendorId] || chatHistories[vendorId].length === 0) {
        const v = VENDORS.find(vnd => vnd.id === vendorId) || VENDORS[0];
        chatHistories[vendorId] = [
            {
                sender: 'bot',
                text: `🌸 Dạ chào bạn! Tiệm hoa ${v.shopName} rất vui được phục vụ bạn. Tiệm có thể tư vấn mẫu hoa, thiết kế riêng, in thiệp miễn phí hoặc giao hoa hỏa tốc 45 phút - 2 giờ ạ! Bạn đang cần tìm hoa cho dịp gì ạ? 💐`,
                time: 'Vừa xong'
            }
        ];
    }

    // Kiểm tra lịch sử: Nếu khách đã từng gửi tin nhắn thì giữ trạng thái chờ nhân viên thật
    const userMsgsCount = chatHistories[vendorId].filter(m => m.sender === 'user').length;
    if (userMsgsCount > 0) {
        chatHandoverStatus[vendorId] = true;
    }

    const isHandedOver = !!chatHandoverStatus[vendorId];
    const statusEl = document.getElementById('chat-shop-status');
    if (statusEl) {
        if (isHandedOver) {
            statusEl.innerHTML = '🟡 Đang chờ nhân viên thật tiếp quản...';
            statusEl.style.color = '#fef08a';
        } else {
            statusEl.innerHTML = '🟢 Trợ Lý AI Tiệm Hoa • Phản Hồi Tức Thì 24/7';
            statusEl.style.color = '#fbcfe8';
        }
    }

    const inputEl = document.getElementById('chat-input-text');
    if (inputEl) {
        inputEl.placeholder = isHandedOver 
            ? 'Nhắn tin cho nhân viên tiệm hoa...' 
            : 'Nhắn tin với tiệm hoặc hỏi Trợ lý AI...';
    }

    const messages = chatHistories[vendorId];
    container.innerHTML = messages.map(m => {
        if (m.sender === 'system') {
            return `
                <div class="chat-bubble system">
                    ${m.text}
                    <small style="display:block; font-size:10px; opacity:0.8; margin-top:4px;">${m.time || ''}</small>
                </div>
            `;
        }
        return `
            <div class="chat-bubble ${m.sender === 'user' ? 'user' : 'bot'}">
                ${m.text}
                <small style="display:block; font-size:10px; opacity:0.7; margin-top:4px; text-align:${m.sender === 'user' ? 'right' : 'left'};">${m.time || ''}</small>
            </div>
        `;
    }).join('');

    container.scrollTop = container.scrollHeight;
}

function sendQuickChatPrompt(promptText) {
    const input = document.getElementById('chat-input-text');
    if (!input) return;
    input.value = promptText;
    handleSendChatMessage(new Event('submit'));
}

function resetChatSession() {
    if (!currentChatVendor) currentChatVendor = VENDORS[0];
    const vId = currentChatVendor.id;
    delete chatHistories[vId];
    delete chatHandoverStatus[vId];
    saveState();
    renderChatMessages(vId);
    showToast(`🔄 Đã làm mới phiên chat với tiệm ${currentChatVendor.shopName}!`);
}

// AI Chat Responses Knowledge Engine (Requirement 1: AI Chat đa dạng hơn)
const AI_CHAT_RESPONSES = {
    price: [
        'Dạ bạn hỏi về mức giá hoa tươi ạ! Tại {shopName}, hoa tươi thiết kế có mức giá cơ sở từ 160.000đ đến 1.800.000đ tùy loại hoa và kích cỡ. Đặc biệt hôm nay tiệm đang áp dụng mã giảm giá HOA50K giảm trực tiếp 50.000đ đấy ạ!',
        'Chào bạn! Mức giá các mẫu hoa tại {shopName} rất phong phú: Bó hoa tươi sinh nhật từ 180k - 350k, kệ hoa khai trương từ 650k - 1tr2, và Lan Hồ Điệp đại sảnh từ 800k. Bạn có mức ngân sách dự kiến bao nhiêu để tiệm gợi ý mẫu phù hợp nhất ạ?',
        'Dạ {shopName} cam kết mức giá minh bạch, niêm yết rõ ràng và KHÔNG tăng giá ngày lễ. Bạn cần tiệm tư vấn mẫu trong tầm giá bao nhiêu ạ?'
    ],
    delivery: [
        'Dạ tiệm {shopName} giao hoa hỏa tốc chỉ trong 45 phút - 2 giờ tại toàn bộ các quận Hà Nội và bán kính < 80km! Hoa được đóng hộp carton bảo vệ và túi chống sốc nước để cánh hoa luôn tươi nguyên vẹn ạ!',
        'Chào bạn! Về vận chuyển, tiệm hỗ trợ giao hẹn giờ chuẩn xác 100% (ví dụ: 8h-10h sáng hoặc 14h-16h chiều). Đặc biệt đơn từ 499k được áp dụng mã FREESHIP50K miễn phí giao hàng toàn sàn ạ!',
        'Dạ trước khi shipper xuất phát, tiệm {shopName} sẽ chụp ảnh bó hoa thực tế gửi bạn duyệt qua Zalo/Chat. Bạn hoàn toàn ưng ý thì tiệm mới cho giao nên bạn yên tâm tuyệt đối nhé!'
    ],
    fresh: [
        'Dạ tiệm {shopName} cam kết 100% hoa tươi cắt cành trực tiếp trong ngày từ các vườn hoa Đà Lạt và nhập khẩu Ecuador. Tiệm có chính sách ĐỀN BÙ VÀ CẮM MỚI 100% nếu hoa bị dập nát hoặc héo rũ ạ!',
        'Toàn bộ hoa tại {shopName} được bảo quản lạnh chuẩn kỹ thuật Florist Châu Âu. Mỗi đơn hoa đều được tặng kèm 1 Gói Dưỡng Hoa Chrysal Hà Lan giúp bình hoa tươi bền 5 - 7 ngày bạn nhé!'
    ],
    customize: [
        'Dạ bạn muốn cắm hoa tone màu riêng đúng không ạ! Master Florist tại {shopName} nhận custom theo mọi yêu cầu: tone Pastel dịu ngọt, tone Đỏ Nhung quyền lực, tone Xanh Lam hy vọng hay tone Cam Cháy khởi nghiệp. Bạn thích tone màu nào ạ?',
        'Chào bạn! Bạn chỉ cần gửi ảnh mẫu bạn thích hoặc mô tả cảm xúc bạn muốn trao gửi, {shopName} sẽ thiết kế tác phẩm hoa độc bản dành riêng cho bạn kèm thiệp in trang trọng miễn phí ạ!'
    ],
    birthday: [
        'Dạ chúc mừng sinh nhật người thân yêu của bạn! Tại {shopName}, các mẫu hoa sinh nhật hot nhất gồm: Bó Hoa Hồng Ohara Trắng Thơm Ngát (360k), Bó Cúc Tana Mộc Mạc Hàn Quốc (180k), và Bó Hồng Đỏ Ecuador Triệu Đô. Bạn tặng cho bạn gái, mẹ hay đồng nghiệp ạ?',
        'Sinh nhật là dịp đặc biệt! Tiệm {shopName} có tặng kèm thiệp in lời chúc trang trọng và banner sinh nhật thiết kế riêng. Bạn muốn tiệm in lời chúc gì lên thiệp ạ?'
    ],
    wedding: [
        'Dạ xin chúc mừng hạnh phúc của bạn! {shopName} chuyên thiết kế hoa cưới cầm tay cô dâu, hoa cài áo chú rể và hoa trang trí xe cưới tone màu tinh khôi. Bạn dự định tổ chức vào ngày nào ạ?',
        'Chào bạn! Hoa cưới tại {shopName} được tuyển chọn từ những đóa hồng trắng O’Hara và hoa rum nhập khẩu cao cấp nhất để cô dâu tỏa sáng rạng ngời trong ngày trọng đại ạ!'
    ],
    care: [
        'Dạ để hoa cắm bình tươi lâu trên 5-7 ngày, bạn hãy: 1) Cắt vát gốc cành hoa góc 45 độ bằng kéo sắc; 2) Cho 1/2 gói dưỡng Chrysal vào nước cắm; 3) Tránh để bình hoa dưới ánh nắng trực tiếp hoặc luồng gió điều hòa nhé bạn!',
        'Mẹo nhỏ từ Florist: Mỗi ngày bạn nên thay nước 1 lần và tỉa bớt lá ngập trong nước để nước không bị vi khuẩn làm thối gốc cành hoa bạn nhé!'
    ],
    voucher: [
        'Dạ tiệm gửi bạn các mã ưu đãi độc quyền toàn sàn hôm nay nhé: 1) HIULYNEW10 (Giảm ngay 10% đơn đầu tiên); 2) FREESHIP50K (Freeship hỏa tốc 50k cho đơn từ 499k); 3) HOA50K (Giảm ngay 50.000đ). Bạn có thể áp dụng ngay ở bước Thanh toán nhé!',
        'Chào bạn! Hiện sàn HIULY đang có voucher HIULYNEW10 giảm 10% và tích lũy 25.000 Điểm Thưởng VIP. Bạn lưu mã để dùng khi đặt hoa nhé!'
    ],
    default: [
        'Dạ chào bạn! Tiệm hoa {shopName} đã nhận được tin nhắn. Bạn đang quan tâm đến mẫu hoa tươi nào hoặc cần giao gấp vào khung giờ nào ạ? Tiệm sẵn sàng tư vấn ngay!',
        'Cảm ơn bạn đã ghé thăm gian hàng {shopName}! Tiệm cam kết hoa tươi 100% cắt cành trong ngày, giao hỏa tốc 45p - 2h và đền bù 100% nếu có bất kỳ lỗi dập cánh nào. Bạn cần tiệm hỗ trợ gì thêm không ạ?',
        'Xin chào! {shopName} rất vui được đồng hành cùng bạn gửi trao yêu thương qua những đóa hoa tươi rạng rỡ nhất. Bạn muốn đặt hoa giao đến khu vực nào tại Hà Nội hay các tỉnh lân cận ạ?'
    ]
};

function getAIChatResponse(message, shopName) {
    const msg = message.toLowerCase();
    let category = 'default';
    if (/giá|bao nhiêu|tiền|chi phí|rẻ|đắt|ngân sách|bảng giá/.test(msg)) category = 'price';
    else if (/giao|ship|vận chuyển|nhanh|hỏa tốc|bao lâu|mấy giờ|khung giờ/.test(msg)) category = 'delivery';
    else if (/tươi|chất lượng|héo|bảo quản|nguồn gốc|đà lạt/.test(msg)) category = 'fresh';
    else if (/custom|thiết kế|riêng|yêu cầu|tone màu|đổi màu|phong cách/.test(msg)) category = 'customize';
    else if (/sinh nhật|birthday|sinh nhat|tuổi mới/.test(msg)) category = 'birthday';
    else if (/cưới|đám cưới|wedding|cô dâu|chú rể|cầm tay/.test(msg)) category = 'wedding';
    else if (/mẹo|giữ|tươi lâu|cắt gốc|chrysal|chăm sóc/.test(msg)) category = 'care';
    else if (/voucher|mã|giảm giá|khuyến mãi|ưu đãi|deal|discount/.test(msg)) category = 'voucher';

    const responses = AI_CHAT_RESPONSES[category];
    const chosen = responses[Math.floor(Math.random() * responses.length)];
    return '🌸 ' + chosen.replace(/{shopName}/g, shopName);
}

function handleSendChatMessage(e) {
    if (e && e.preventDefault) e.preventDefault();
    const input = document.getElementById('chat-input-text');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;

    if (!currentChatVendor) currentChatVendor = VENDORS[0];
    const vId = currentChatVendor.id;

    if (!chatHistories[vId]) chatHistories[vId] = [];

    const now = new Date();
    const timeStr = now.getHours().toString().padStart(2, '0') + ':' + now.getMinutes().toString().padStart(2, '0');

    // Kiểm tra lịch sử chat và cờ trạng thái chuyển giao
    const priorUserMsgsCount = chatHistories[vId].filter(m => m.sender === 'user').length;
    const isAlreadyHandedOver = !!chatHandoverStatus[vId] || priorUserMsgsCount > 0;

    // Thêm tin nhắn của khách hàng vào lịch sử
    chatHistories[vId].push({
        sender: 'user',
        text: text,
        time: timeStr
    });

    input.value = '';
    renderChatMessages(vId);

    // XỬ LÝ SỰ KIỆN:
    // 1. Bot chỉ gửi đúng 1 lời chào tự động duy nhất ở đầu phiên (khi mở modal).
    // 2. Khi khách hàng phản hồi lần đầu (ví dụ: "có", hỏi mua hoa...):
    //    Bot DỪNG LẠI NGAY LẬP TỨC và chuyển trạng thái sang chờ nhân viên thật tiếp quản.
    //    Tuyệt đối không để bot tự động nhảy vào trả lời đè các câu lặp nữa!
    // 3. Từ các tin nhắn tiếp theo của khách (ví dụ: "có", "alo",...):
    //    Bot hoàn toàn im lặng, giữ nguyên hội thoại để nhân viên thật trả lời.
    if (!isAlreadyHandedOver) {
        chatHandoverStatus[vId] = true;
        saveState();

        setTimeout(() => {
            chatHistories[vId].push({
                sender: 'system',
                text: `🔔 <strong>Hệ thống:</strong> Trợ lý ảo đã ghi nhận tin nhắn của bạn và chuyển cuộc trò chuyện sang <strong>Nhân viên tư vấn của ${currentChatVendor.shopName}</strong>. Vui lòng đợi trong giây lát, nhân viên thật sẽ tiếp quản và phản hồi bạn ngay ạ! 🧑‍💼`,
                time: timeStr
            });
            saveState();
            renderChatMessages(vId);
        }, 300);
    } else {
        // Khách hàng đang trong phiên chờ nhân viên thật -> Bot dừng hoàn toàn, không trả lời tự động nữa
        saveState();
    }
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
}

function openModal(id) {
    if (id === 'florist-chat-modal') {
        openFloristChat();
        return;
    }
    if (id === 'my-orders-modal') {
        openMyOrdersModal();
        return;
    }
    if (id === 'wishlist-modal') {
        openWishlistModal();
        return;
    }
    if (id === 'vendor-register-modal') {
        openVendorRegistrationModal();
        return;
    }
    if (id === 'privacy-gdpr-modal') {
        openPrivacyModal();
        return;
    }
    const el = document.getElementById(id);
    if (el) {
        el.classList.remove('hidden');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    }
}

function shareSocial(platform) {
    const url = window.location.href;
    if (platform === 'facebook') {
        window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'width=600,height=400');
    } else {
        copyProductLink();
    }
}

function copyProductLink() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('🔗 Đã sao chép liên kết sản phẩm!');
        }).catch(() => {
            showToast('🔗 Đã sao chép liên kết sản phẩm!');
        });
    } else {
        showToast('🔗 Đã sao chép liên kết sản phẩm!');
    }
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
    initFlashSaleTimer();
    updateAuthUI();
    renderProducts();
    updateCartBadge();
    updateWishlistBadge();
    checkWelcomePopup();
    checkCartAbandonment();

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