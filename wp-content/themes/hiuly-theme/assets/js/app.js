/* HiuLy Premier Flower Store Application Logic */

// HELPER FOR VIETNAMESE SEARCH MATCHING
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

// INITIAL SEEDED USERS FOR ROLE-BASED AUTH
const INITIAL_USERS = [
    {
        id: 'usr-admin-01',
        name: 'Quản Trị Viên HiuLy',
        email: 'admin@hiuly.vn',
        password: 'admin123',
        phone: '0909888999',
        address: 'Hệ thống Quản trị WordPress HiuLy Store',
        role: 'admin',
        roleName: '👑 Quản Trị Viên (Administrator)',
        permissions: 'Toàn quyền Quản lý Đơn hàng, Sản phẩm, Vouchers & Người dùng'
    },
    {
        id: 'usr-cust-01',
        name: 'Nguyễn Thanh Hằng',
        email: 'khachhang@gmail.com',
        password: '123456',
        phone: '0912345678',
        address: '88 Lê Lợi, Phường Bến Nghé, Quận 1, TP.HCM',
        role: 'customer',
        roleName: '🌸 Khách Hàng VIP (Customer)',
        permissions: 'Mua hàng, Đặt thiệp, Xem đơn hàng cá nhân'
    }
];

// INITIAL DATA CATALOG (36 Real Flower Products from User Uploaded Images)
const INITIAL_PRODUCTS = [
    {
        id: 'fl-01',
        title: 'Bó Hoa Hồng Baby Phấn Khổng Lồ Sweet Romance',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 890000,
        oldPrice: 1050000,
        rating: 5.0,
        soldCount: 1420,
        image: 'assets/images/ABRO9238.WEBP',
        meaning: 'Hàng trăm đóa hồng baby phấn bồng bềnh thắt nơ trắng kiêu sa, biểu tượng tình yêu ngọt ngào thuần khiết.',
        isFlashSale: true,
        stock: 35
    },
    {
        id: 'fl-02',
        title: 'Bó Hoa Hồng Xanh Olympic & Cẩm Chướng Xanh Bơ',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 920000,
        oldPrice: 1100000,
        rating: 4.9,
        soldCount: 980,
        image: 'assets/images/AGUI6457.JPG',
        meaning: 'Phối màu xanh pastel biển trời tươi mát từ hoa hồng xanh viền trắng, cát tường và cẩm chướng xanh bơ mang lại năng lượng hy vọng.',
        isFlashSale: true,
        stock: 20
    },
    {
        id: 'fl-03',
        title: 'Bó Hoa Lan Cymbidium Xanh Bơ & Hoa Ly Trắng Nghệ Thuật',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 1350000,
        oldPrice: 1600000,
        rating: 5.0,
        soldCount: 640,
        image: 'assets/images/AKGG4782.WEBP',
        meaning: 'Lan kiếm Cymbidium xanh bơ thanh tao kết hợp ly trắng thơm ngát và rum trắng quý phái cho không gian sang trọng.',
        isFlashSale: false,
        stock: 15
    },
    {
        id: 'fl-04',
        title: 'Bó Hoa Thược Dược Mùa Thu & Lan Vũ Nữ Hoàng Kim',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 1180000,
        oldPrice: 1350000,
        rating: 4.9,
        soldCount: 820,
        image: 'assets/images/ALYN0242.WEBP',
        meaning: 'Tone màu hoàng kim ấm áp kết hợp hoa thược dược phấn, lan vũ nữ rực rỡ và hồng cappuccino mang lại thịnh vượng ngày khai trương.',
        isFlashSale: true,
        stock: 22
    },
    {
        id: 'fl-05',
        title: 'Giỏ Hoa Cẩm Tú Cầu Xanh Lam & Hồng Phấn Mad Hatter',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 1450000,
        oldPrice: 1750000,
        rating: 5.0,
        soldCount: 1150,
        image: 'assets/images/AMRO4083.WEBP',
        meaning: 'Giỏ hoa mây đan tròn đầy ắp cẩm tú cầu xanh đại dương bồng bềnh phối cùng hồng phấn Juliet ngọt ngào, món quà tri ân tinh tế.',
        isFlashSale: true,
        stock: 28
    },
    {
        id: 'fl-06',
        title: 'Giỏ Gỗ Hoa Hồng Môn Tím & Thược Dược Phấn Zen',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 1250000,
        oldPrice: 1450000,
        rating: 4.9,
        soldCount: 530,
        image: 'assets/images/APVR7399.WEBP',
        meaning: 'Giỏ gỗ mộc mạc cắm nghệ thuật hoa hồng môn tím cánh cong, thược dược và cẩm tú cầu dịu dàng cho bàn làm việc.',
        isFlashSale: false,
        stock: 18
    },
    {
        id: 'fl-07',
        title: 'Bó Hoa Lan Vanda Tím & Thược Dược Phấn Khai Trương',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 1550000,
        oldPrice: 1800000,
        rating: 5.0,
        soldCount: 710,
        image: 'assets/images/ARXG0383.WEBP',
        meaning: 'Hoa Lan Vanda tím quý phái hòa quyện cẩm tú cầu trắng và thược dược phấn, biểu trưng cho sự uy tín và thành công bền vững.',
        isFlashSale: false,
        stock: 12
    },
    {
        id: 'fl-08',
        title: 'Bó Hoa Hồng Đỏ Nhung & Cẩm Tú Cầu Trắng Meet Flora',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 950000,
        oldPrice: 1150000,
        rating: 5.0,
        soldCount: 1680,
        image: 'assets/images/AWRF2848.WEBP',
        meaning: 'Hồng đỏ Ecuador nhung thắm phối cẩm tú cầu trắng tuyết tinh khôi, thông điệp tình yêu mãnh liệt và duy nhất.',
        isFlashSale: true,
        stock: 40
    },
    {
        id: 'fl-09',
        title: 'Bó Hoa Hồng Tỉ Muội Cánh Sen Điểm Lan Hồ Điệp Trắng',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 1080000,
        oldPrice: 1250000,
        rating: 4.9,
        soldCount: 890,
        image: 'assets/images/BADA1113.WEBP',
        meaning: 'Rực rỡ với hàng trăm bông hồng tỉ muội hồng cánh sen điểm xuyết cánh lan hồ điệp trắng kiêu sa, bọc giấy chấm bi nữ tính.',
        isFlashSale: false,
        stock: 25
    },
    {
        id: 'fl-10',
        title: 'Bó Hoa Chuông Tím Campanula Huyền Bí',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 820000,
        oldPrice: 950000,
        rating: 4.8,
        soldCount: 670,
        image: 'assets/images/BAZT0929.WEBP',
        meaning: 'Hoa chuông tím Campanula rung rinh trong nắng, biểu tượng của sự kiên định, lòng biết ơn và sự lãng mạn sâu sắc.',
        isFlashSale: true,
        stock: 20
    },
    {
        id: 'fl-11',
        title: 'Bó Hoa Hồng Đỏ Nhung Gói Giấy Nhăn Cherry Flora',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 880000,
        oldPrice: 990000,
        rating: 5.0,
        soldCount: 1520,
        image: 'assets/images/BBDH7262.WEBP',
        meaning: 'Hồng đỏ nhung cánh xoắn cổ điển bọc giấy nhăn trắng phồng độc đáo phong cách Hàn Quốc, lời hẹn ước bền lâu.',
        isFlashSale: true,
        stock: 30
    },
    {
        id: 'fl-12',
        title: 'Bó Hoa Mẫu Đơn Trắng Kem & Phối Ren Tiểu Thư',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 1380000,
        oldPrice: 1650000,
        rating: 5.0,
        soldCount: 790,
        image: 'assets/images/BBKT1695.WEBP',
        meaning: 'Mẫu đơn trắng kem bồng bềnh quý phái viền ren hoa tinh xảo, tuyệt phẩm dành riêng cho người phụ nữ thanh lịch.',
        isFlashSale: false,
        stock: 14
    },
    {
        id: 'fl-13',
        title: 'Bó Hoa Lay Ơn Tím Khói & Tulip Xanh Khói Huyền Ảo',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 860000,
        oldPrice: 980000,
        rating: 4.9,
        soldCount: 640,
        image: 'assets/images/BELK4580.WEBP',
        meaning: 'Sự phối hợp màu tím khói và xanh lavender độc nhất vô nhị từ lay ơn tím, tulip và hoa hồng khói sang chảnh.',
        isFlashSale: true,
        stock: 16
    },
    {
        id: 'fl-14',
        title: 'Giỏ Hoa Mây Cẩm Tú Cầu Xanh Biển & Hoa Chuông',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 1320000,
        oldPrice: 1550000,
        rating: 5.0,
        soldCount: 780,
        image: 'assets/images/BENO5792.WEBP',
        meaning: 'Giỏ mây trắng thanh khiết kết hợp tú cầu xanh biển pastel và chuông tím dịu mát cho sinh nhật và ngày kỷ niệm.',
        isFlashSale: false,
        stock: 20
    },
    {
        id: 'fl-15',
        title: 'Bó Hoa Thược Dược San Hô & Lan Hồ Điệp Trắng',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 1290000,
        oldPrice: 1500000,
        rating: 4.9,
        soldCount: 610,
        image: 'assets/images/BHJL5754.WEBP',
        meaning: 'Thược dược hồng san hô phối lan hồ điệp trắng và lay ơn trắng tạo nên bức tranh hoa rạng ngời và trang nhã.',
        isFlashSale: false,
        stock: 15
    },
    {
        id: 'fl-16',
        title: 'Bánh Kem Hoa Tươi Sinh Nhật Hộp Tròn & Nơ Hồng',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 750000,
        oldPrice: 890000,
        rating: 5.0,
        soldCount: 1930,
        image: 'assets/images/BLGT2628.WEBP',
        meaning: 'Hộp tròn tạo hình bánh sinh nhật từ hoa hồng phấn, cẩm tú cầu hồng điểm nến xinh xắn, món quà bất ngờ đáng yêu.',
        isFlashSale: true,
        stock: 45
    },
    {
        id: 'fl-17',
        title: 'Bó Hoa Hồng Môn Xanh Dương & Cẩm Chướng Đại Dương',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 1150000,
        oldPrice: 1350000,
        rating: 4.9,
        soldCount: 750,
        image: 'assets/images/BPWI7818.WEBP',
        meaning: 'Tone màu xanh đại dương quyền lực bọc giấy đen nhám cao cấp, biểu trưng cho tương lai rộng mở và thăng tiến.',
        isFlashSale: true,
        stock: 18
    },
    {
        id: 'fl-18',
        title: 'Giỏ Hoa Mây Trắng 99 Bông Hồng Baby Điểm Lan Hồ Điệp',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 1850000,
        oldPrice: 2200000,
        rating: 5.0,
        soldCount: 490,
        image: 'assets/images/BRZZ7239.WEBP',
        meaning: 'Giỏ mây khổng lồ sum suê 99 bông hồng baby phấn điểm lan hồ điệp trắng, món quà đẳng cấp cho dịp đại lễ khai trương.',
        isFlashSale: false,
        stock: 10
    },
    {
        id: 'fl-19',
        title: 'Bó Hoa Hồng Cerise & Cúc Họa Mi Xơ Dừa Hồng',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 790000,
        oldPrice: 900000,
        rating: 4.8,
        soldCount: 860,
        image: 'assets/images/CAGZ0781.WEBP',
        meaning: 'Hồng cerise đậm đà phối cúc họa mi trắng trên nền giấy xơ dừa hồng thủ công mang lại nét đẹp trẻ trung lôi cuốn.',
        isFlashSale: true,
        stock: 24
    },
    {
        id: 'fl-20',
        title: 'Bó Hoa Hồng Dâu Ngọt Ngào Berry Pink Card',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 850000,
        oldPrice: 960000,
        rating: 4.9,
        soldCount: 1120,
        image: 'assets/images/CAVO0512.WEBP',
        meaning: 'Hồng dâu búp mọng phối quả dâu rừng và hoa cúc nhỏ gói giấy mộc, mang vị ngọt ngào như tình yêu đầu.',
        isFlashSale: true,
        stock: 30
    },
    {
        id: 'fl-21',
        title: 'Bó Hoa Sinh Nhật Y.Rosa Hồng Phấn & Đồng Tiền Nhí',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 780000,
        oldPrice: 890000,
        rating: 4.9,
        soldCount: 1340,
        image: 'assets/images/CEEX5229.WEBP',
        meaning: 'Thiết kế sinh nhật chuẩn Hàn Quốc với hồng phấn, hoa đồng tiền nhí và phi yến thanh lịch gửi gắm vạn điều may.',
        isFlashSale: true,
        stock: 28
    },
    {
        id: 'fl-22',
        title: 'Bó Hoa Mẫu Đơn Trắng Hồng & Hoa Tuyết Xanh Pastel',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 1280000,
        oldPrice: 1490000,
        rating: 5.0,
        soldCount: 620,
        image: 'assets/images/CESL5282.WEBP',
        meaning: 'Đóa mẫu đơn trắng hồng nở xòe duyên dáng bên hoa tuyết xanh Oxypetalum, vẻ đẹp thanh tao như nàng thơ.',
        isFlashSale: false,
        stock: 16
    },
    {
        id: 'fl-23',
        title: 'Giỏ Mây Hoa Đồng Tiền Nhí Hồng Phấn Wuli Flora',
        category: 'gio-hoa',
        categoryName: 'Giỏ Hoa Cao Cấp',
        price: 1190000,
        oldPrice: 1390000,
        rating: 4.9,
        soldCount: 580,
        image: 'assets/images/CHTQ7045.WEBP',
        meaning: 'Giỏ mây cắm vòm tròn đầy đặn hàng chục đóa đồng tiền nhí hồng pastel, đem lại niềm vui rạng rỡ và may mắn.',
        isFlashSale: false,
        stock: 19
    },
    {
        id: 'fl-24',
        title: 'Bó Hoa Hồng Trắng Kem & Lay Ơn Trắng Tinh Khôi',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 820000,
        oldPrice: 950000,
        rating: 4.8,
        soldCount: 740,
        image: 'assets/images/CIXD2083.WEBP',
        meaning: 'Tone trắng kem tinh khôi từ hoa hồng trắng, cát tường và lay ơn trắng bọc giấy xanh mạ non thanh nhã.',
        isFlashSale: true,
        stock: 22
    },
    {
        id: 'fl-25',
        title: 'Bó Hoa Hồng Đỏ 99 Bông Giấy Xanh Coban Tình Yêu Bất Tử',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 1950000,
        oldPrice: 2300000,
        rating: 5.0,
        soldCount: 410,
        image: 'assets/images/CKTH1159.WEBP',
        meaning: '99 bông hoa hồng đỏ thắm nở rộ bọc giấy xanh Coban quý phái, lời tuyên thệ yêu em trọn kiếp không phai.',
        isFlashSale: false,
        stock: 8
    },
    {
        id: 'fl-26',
        title: 'Bó Hoa Hồng Vàng Ánh Kim Catalina & Chuông Tím',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 890000,
        oldPrice: 1050000,
        rating: 4.9,
        soldCount: 920,
        image: 'assets/images/CLQQ4472.WEBP',
        meaning: 'Hồng vàng búp tròn Catalina phối chuông tím quý phái, mang lại năng lượng tài lộc bùng nổ cho lễ khai trương.',
        isFlashSale: true,
        stock: 26
    },
    {
        id: 'fl-27',
        title: 'Giỏ Hoa Mây Khai Trương W Flower Studio Vàng Rực Rỡ',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 1390000,
        oldPrice: 1650000,
        rating: 5.0,
        soldCount: 880,
        image: 'assets/images/DBOK4589.WEBP',
        meaning: 'Giỏ hoa mây vàng cắm hoa hồng vàng, cúc pingpong vàng, tú cầu xanh và hoa rum trắng, khai trương hồng phát.',
        isFlashSale: true,
        stock: 20
    },
    {
        id: 'fl-28',
        title: 'Bó Hoa Hồng Xanh Mint Tiffany Kèm Bóng Bay Sinh Nhật',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 1450000,
        oldPrice: 1700000,
        rating: 5.0,
        soldCount: 690,
        image: 'assets/images/EDOP7705.WEBP',
        meaning: 'Hồng xanh ngọc mint Tiffany 99 bông đơm hoa viền cánh sen kèm bóng bay pastel sang trọng, món quà sinh nhật đỉnh cao.',
        isFlashSale: false,
        stock: 12
    },
    {
        id: 'fl-29',
        title: 'Giỏ Hoa Khai Trương Phát Tài Lan Vũ Nữ & Hồng Vàng',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 1650000,
        oldPrice: 1950000,
        rating: 5.0,
        soldCount: 510,
        image: 'assets/images/FEYX1230.WEBP',
        meaning: 'Giỏ mây phong cách Nhật Bản kết hợp hoa hồng vàng, lan vũ nữ vàng rực, rum vàng và hồng môn xanh tài lộc.',
        isFlashSale: false,
        stock: 15
    },
    {
        id: 'fl-30',
        title: 'Bó Hoa Cầm Tay Cô Dâu Hồng Juliet & Ren Phấn Bridal',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 1150000,
        oldPrice: 1350000,
        rating: 5.0,
        soldCount: 430,
        image: 'assets/images/HABU2994.WEBP',
        meaning: 'Hoa hồng triệu đô Juliet kết hợp hoa trắng phủ ren và ruy băng thướt tha, tôn vinh vẻ đẹp cô dâu ngày trọng đại.',
        isFlashSale: false,
        stock: 10
    },
    {
        id: 'fl-31',
        title: 'Bó Hoa Lan Hồ Điệp Trắng Xanh & Ly Kép Rum Đen Quý Phái',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 1750000,
        oldPrice: 2100000,
        rating: 5.0,
        soldCount: 380,
        image: 'assets/images/KBDP2195.WEBP',
        meaning: 'Lan hồ điệp trắng tinh khôi phối cành lan xanh biển, hoa ly kép và hoa rum đen huyền bí, nghệ thuật cắm hoa đương đại.',
        isFlashSale: false,
        stock: 10
    },
    {
        id: 'fl-32',
        title: 'Kệ Hoa Khai Trương Hoàng Gia Protea & Lan Hồ Điệp Rủ',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 2850000,
        oldPrice: 3400000,
        rating: 5.0,
        soldCount: 320,
        image: 'assets/images/SAJB7100.WEBP',
        meaning: 'Kệ hoa khai trương vương giả với hoa Protea vua Nam Phi, lan hồ điệp trắng rủ thướt tha và lan vũ nữ đón tài rước lộc.',
        isFlashSale: false,
        stock: 6
    },
    {
        id: 'fl-33',
        title: 'Bó Hoa Lan Hồ Điệp Trắng Chanel & Hồng Môn Trắng Tinh Khôi',
        category: 'lan-ho-diep',
        categoryName: 'Lan Hồ Điệp',
        price: 1680000,
        oldPrice: 1950000,
        rating: 5.0,
        soldCount: 490,
        image: 'assets/images/TAII2159.WEBP',
        meaning: 'Lan hồ điệp trắng cao cấp kết hợp hồng môn trắng và lá môn cẩm thạch phong cách Chanel thanh lịch tột bậc.',
        isFlashSale: false,
        stock: 12
    },
    {
        id: 'fl-34',
        title: 'Bó Hoa Hướng Dương Nắng Vàng & Lan Hồ Điệp Khai Trương',
        category: 'khai-truong',
        categoryName: 'Hoa Khai Trương',
        price: 950000,
        oldPrice: 1150000,
        rating: 5.0,
        soldCount: 1280,
        image: 'assets/images/UCHB7116.WEBP',
        meaning: 'Hoa hướng dương đại đóa rực rỡ phối hoa hồng cam Spirit và lan hồ điệp vàng, mang nguồn năng lượng phát tài phát lộc.',
        isFlashSale: true,
        stock: 32
    },
    {
        id: 'fl-35',
        title: 'Bó Hoa Mẫu Đơn Kem Phấn & Tulip Trắng Viền Ngọc Trai Romantic',
        category: 'tinh-yeu',
        categoryName: 'Hoa Tình Yêu',
        price: 1490000,
        oldPrice: 1790000,
        rating: 5.0,
        soldCount: 860,
        image: 'assets/images/QAIE7805.WEBP',
        meaning: 'Mẫu đơn kem phấn phối tulip trắng bọc giấy hồng viền ngọc trai thủ công kèm túi quà sang trọng, tuyệt đỉnh yêu thương.',
        isFlashSale: true,
        stock: 15
    },
    {
        id: 'fl-36',
        title: 'Bó Hoa Ốc Quế Ice Cream Cone Hồng Phấn & Mao Lương',
        category: 'sinh-nhat',
        categoryName: 'Hoa Sinh Nhật',
        price: 590000,
        oldPrice: 690000,
        rating: 4.9,
        soldCount: 1450,
        image: 'assets/images/IMG_E1328.JPG',
        meaning: 'Thiết kế cây kem ốc quế cắm hoa hồng phấn và mao lương xinh xắn thắt nơ bướm, món quà sinh nhật ngọt ngào đáng yêu.',
        isFlashSale: true,
        stock: 40
    }
];

const TIKTOK_REELS = [
    {
        title: '🌸 Bó hoa hồng baby phấn ngọt ngào',
        views: '184.5k lượt xem',
        productId: 'fl-01',
        video: 'assets/videos/user_reel_1.mp4',
        poster: 'assets/images/ABRO9238.WEBP'
    },
    {
        title: '💐 Mix hoa hồng xanh Olympic & cẩm chướng',
        views: '228.2k lượt xem',
        productId: 'fl-02',
        video: 'assets/videos/user_reel_2.mp4',
        poster: 'assets/images/AGUI6457.JPG'
    },
    {
        title: '🌻 Bó hoa hướng dương & hồng cam khai trương',
        views: '310.9k lượt xem',
        productId: 'fl-34',
        video: 'assets/videos/user_reel_3.mp4',
        poster: 'assets/images/UCHB7116.WEBP'
    },
    {
        title: '🌹 Hoa hồng đỏ nhung Cherry Flora sang chảnh',
        views: '405.1k lượt xem',
        productId: 'fl-11',
        video: 'assets/videos/user_reel_4.mp4',
        poster: 'assets/images/BBDH7262.WEBP'
    }
];

// STATE MANAGEMENT WITH LOCALSTORAGE PERSISTENCE
let users = JSON.parse(localStorage.getItem('bloomify_users')) || INITIAL_USERS;
let currentUser = JSON.parse(localStorage.getItem('bloomify_current_user')) || null;
let products = INITIAL_PRODUCTS; // Always use user uploaded flower images
let cart = JSON.parse(localStorage.getItem('bloomify_cart')) || [];
let orders = JSON.parse(localStorage.getItem('bloomify_orders')) || [
    {
        id: 'HOA1001',
        customerEmail: 'khachhang@gmail.com',
        customerName: 'Nguyễn Thanh Hằng',
        phone: '0912345678',
        address: '88 Lê Lợi, Q.1, TP.HCM',
        deliveryDate: '2026-09-09',
        deliveryTime: '08:00 - 10:00',
        cardMsg: 'Chúc sinh nhật vui vẻ nhé em gái cưng! ❤️',
        items: [
            { title: 'Bó Hoa Hồng Baby Phấn Khổng Lồ Sweet Romance', price: 890000, qty: 1 }
        ],
        total: 890000,
        status: 'wc-crafting-flowers',
        statusText: '🌸 Đang cắm hoa',
        paymentMethod: 'VietQR',
        createdAt: '2026-09-08 10:30'
    }
];
let activeCategory = 'all';
let currentVoucher = null;
let currentRoleView = 'customer'; // 'customer' or 'admin'

// HELPER FUNCTIONS
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `✨ ${message}`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

function saveState() {
    localStorage.setItem('bloomify_users', JSON.stringify(users));
    localStorage.setItem('bloomify_current_user', JSON.stringify(currentUser));
    localStorage.setItem('bloomify_products', JSON.stringify(products));
    localStorage.setItem('bloomify_cart', JSON.stringify(cart));
    localStorage.setItem('bloomify_orders', JSON.stringify(orders));
}

// USER AUTHENTICATION & ROLE MANAGEMENT
function updateAuthUI() {
    const nameEl = document.getElementById('user-display-name');
    const tagEl = document.getElementById('user-role-tag');
    const iconEl = document.getElementById('user-role-icon');
    const btnAuth = document.getElementById('btn-auth-action');

    if (currentUser) {
        nameEl.innerText = currentUser.name;
        tagEl.innerText = currentUser.role === 'admin' ? 'ADMIN' : 'VIP';
        tagEl.className = `role-tag ${currentUser.role}`;
        iconEl.innerText = currentUser.role === 'admin' ? '👑' : '👤';
        btnAuth.innerHTML = `<i data-lucide="log-out"></i> Đăng Xuất`;
        btnAuth.onclick = handleLogout;
    } else {
        nameEl.innerText = 'Khách Vãng Lai';
        tagEl.innerText = 'Guest';
        tagEl.className = 'role-tag guest';
        iconEl.innerText = '👤';
        btnAuth.innerHTML = `<i data-lucide="log-in"></i> Đăng Nhập / Đăng Ký`;
        btnAuth.onclick = openAuthModal;
    }
    if (window.lucide) lucide.createIcons();
}

function openAuthModal() {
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

        // Auto-switch to Admin view if Admin logged in
        if (currentUser.role === 'admin' && currentRoleView !== 'admin') {
            toggleRoleView('admin');
        }
    } else {
        errorBox.innerText = '❌ Sai Email hoặc Mật khẩu. Vui lòng kiểm tra lại!';
        errorBox.classList.remove('hidden');
    }
}

function handleRegisterSubmit(e) {
    e.preventDefault();
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value;
    const pass = document.getElementById('reg-password').value;
    const role = document.getElementById('reg-role').value;

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        alert('Email này đã được đăng ký! Vui lòng chọn Đăng Nhập.');
        return;
    }

    const newUser = {
        id: 'usr-' + Date.now(),
        name,
        email,
        password: pass,
        phone,
        address: 'Địa chỉ mặc định',
        role,
        roleName: role === 'admin' ? '👑 Quản Trị Viên (Administrator)' : '🌸 Khách Hàng VIP (Customer)',
        permissions: role === 'admin' ? 'Toàn quyền Admin' : 'Mua hàng cá nhân'
    };

    users.push(newUser);
    currentUser = newUser;
    saveState();
    updateAuthUI();
    closeModal('auth-modal');
    showToast(`Đăng ký tài khoản thành công! Quyền: ${newUser.roleName}`);

    if (role === 'admin') toggleRoleView('admin');
}

function handleLogout() {
    currentUser = null;
    saveState();
    updateAuthUI();
    if (currentRoleView === 'admin') toggleRoleView('customer');
    showToast('Đã đăng xuất tài khoản!');
}

// ROLE AUTHORIZATION GUARD FOR ADMIN DASHBOARD
function toggleRoleView(targetRole = null) {
    const custApp = document.getElementById('customer-app');
    const adminApp = document.getElementById('admin-app');
    const roleLabel = document.getElementById('role-label');

    let nextRole = targetRole || (currentRoleView === 'customer' ? 'admin' : 'customer');

    // SECURITY CHECK: Guard Admin Route
    if (nextRole === 'admin') {
        if (!currentUser || currentUser.role !== 'admin') {
            alert('🔒 QUYỀN TRUY CẬP BỊ TỪ CHỐI!\nBạn phải đăng nhập bằng tài khoản Administrator (Ví dụ: admin@bloomify.vn) để vào trang Quản Trị Admin.');
            openAuthModal();
            fillQuickLogin('admin@bloomify.vn', 'admin123');
            return;
        }
    }

    currentRoleView = nextRole;

    if (currentRoleView === 'admin') {
        custApp.classList.add('hidden');
        adminApp.classList.remove('hidden');
        roleLabel.innerText = '👤 Xem Giao Diện Khách Hàng';
        document.getElementById('admin-sidebar-name').innerText = currentUser.name;
        renderAdminOrders();
        renderAdminProducts();
        renderAdminUsers();
    } else {
        adminApp.classList.add('hidden');
        custApp.classList.remove('hidden');
        roleLabel.innerText = '⚙️ Trang Admin WP';
    }
}

// RENDER PRODUCTS WITH CATEGORY & LIVE SEARCH FILTERING
function renderProducts(searchQuery = '') {
    const grid = document.getElementById('product-grid-container');
    if (!grid) return;

    const normQuery = removeVietnameseTones(searchQuery.trim());

    let filtered = products.filter(p => {
        const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
        if (!matchesCategory) return false;

        if (!normQuery) return true;

        const normTitle = removeVietnameseTones(p.title);
        const normCat = removeVietnameseTones(p.categoryName);
        const normMeaning = removeVietnameseTones(p.meaning);

        return normTitle.includes(normQuery) || normCat.includes(normQuery) || normMeaning.includes(normQuery);
    });

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align:center; padding: 40px; background:#fff; border-radius:16px;">
                <p style="font-size:40px;">🔍</p>
                <h3 style="font-size:18px; color:#1e293b; margin:10px 0;">Không tìm thấy bó hoa nào phù hợp với từ khóa "${searchQuery}"</h3>
                <p style="color:#64748b; font-size:14px;">Thử tìm với từ khóa khác như "hồng đỏ", "hướng dương", "tú cầu", "lan hồ điệp"...</p>
                <button class="btn-primary" style="margin-top:16px;" onclick="resetSearch()">Xem Tất Cả Hoa</button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card">
            <div class="product-img-wrapper">
                <img src="${p.image}" alt="${p.title}">
                ${p.isFlashSale ? `<span class="sale-badge">⚡ FLASH SALE</span>` : ''}
            </div>
            <div class="product-info">
                <span class="product-cat">${p.categoryName}</span>
                <h3 class="product-title">${p.title}</h3>
                <div class="product-meta">
                    <span class="stars">★ ${p.rating}</span>
                    <span>• Đã bán ${p.soldCount > 1000 ? (p.soldCount/1000).toFixed(1) + 'k' : p.soldCount}</span>
                </div>
                <div class="price-row">
                    <span class="current-price">${formatCurrency(p.price)}</span>
                    ${p.oldPrice ? `<span class="old-price">${formatCurrency(p.oldPrice)}</span>` : ''}
                </div>
                <div class="card-actions">
                    <button class="btn-secondary flex-1" onclick="openProductDetail('${p.id}')">Chi Tiết</button>
                    <button class="btn-primary" onclick="addToCart('${p.id}')">🛒 Thêm</button>
                </div>
            </div>
        </div>
    `).join('');
}

// LIVE SEARCH DROPDOWN HANDLER
function setupLiveSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    if (!searchInput || !searchResults) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const normQuery = removeVietnameseTones(query.trim());

        // Real-time catalog filter
        renderProducts(query);

        if (!normQuery) {
            searchResults.classList.add('hidden');
            return;
        }

        const matches = products.filter(p => {
            const normTitle = removeVietnameseTones(p.title);
            const normCat = removeVietnameseTones(p.categoryName);
            return normTitle.includes(normQuery) || normCat.includes(normQuery);
        });

        if (matches.length === 0) {
            searchResults.innerHTML = `<div style="padding:16px; text-align:center; color:#64748b; font-size:13px;">Không tìm thấy hoa nào phù hợp</div>`;
        } else {
            searchResults.innerHTML = matches.slice(0, 6).map(p => `
                <div class="search-item" onclick="selectSearchItem('${p.id}')">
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

    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            searchResults.classList.add('hidden');
            scrollToShop();
        }
    });

    document.addEventListener('click', (e) => {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            searchResults.classList.add('hidden');
        }
    });
}

function selectSearchItem(productId) {
    const searchResults = document.getElementById('search-results');
    if (searchResults) searchResults.classList.add('hidden');
    openProductDetail(productId);
}

function resetSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    activeCategory = 'all';
    renderProducts();
}

// VOUCHER MODAL & HERO BUTTON ACTION
function openVouchersModal() {
    claimVoucher('HOA50K');
    showToast('🎉 ĐÃ LƯU MÃ HOA50K! Bạn được giảm ngay 50.000đ khi đặt hoa tại HiuLy Flower Store.');
    toggleCartDrawer(true);
}

// RENDER FLASH SALE
function renderFlashSale() {
    const container = document.getElementById('flash-products-container');
    if (!container) return;

    const flashItems = products.filter(p => p.isFlashSale);
    container.innerHTML = flashItems.map(p => `
        <div class="product-card" style="background:#fff;">
            <div class="product-img-wrapper" style="height:180px;">
                <img src="${p.image}" alt="${p.title}">
            </div>
            <div class="product-info" style="padding:12px;">
                <h4 style="font-size:13px; font-weight:700; height:36px; overflow:hidden;">${p.title}</h4>
                <div class="price-row" style="margin:8px 0;">
                    <span class="current-price" style="font-size:15px;">${formatCurrency(p.price)}</span>
                </div>
                <button class="btn-primary" style="padding:6px 12px; font-size:12px; width:100%;" onclick="addToCart('${p.id}')">Mua Ngay Flash Sale</button>
            </div>
        </div>
    `).join('');
}

// RENDER TIKTOK REELS WITH REAL MP4 VIDEOS
function renderTikTokReels() {
    const container = document.getElementById('reels-container');
    if (!container) return;

    container.innerHTML = TIKTOK_REELS.map(r => `
        <div class="reel-card">
            <video class="reel-video" src="${r.video}" poster="${r.poster}" autoplay loop muted playsinline preload="metadata"></video>
            <div class="reel-video-controls">
                <span class="reel-tag">🔴 LIVE REEL</span>
                <button class="btn-mute-toggle" onclick="toggleMuteReel(this)">🔇 Tắt tiếng</button>
            </div>
            <div class="reel-overlay">
                <span style="font-size:12px; color:#cbd5e1;">👁️ ${r.views}</span>
                <h4 style="font-size:15px; color:#fff;">${r.title}</h4>
                <button class="btn-primary" style="font-size:12px; padding:8px 14px;" onclick="addToCart('${r.productId}')">
                    🛒 Mua Ngay Sản Phẩm Trong Clip
                </button>
            </div>
        </div>
    `).join('');
}

function toggleMuteReel(btn) {
    const card = btn.closest('.reel-card');
    const video = card.querySelector('video');
    if (video) {
        video.muted = !video.muted;
        btn.innerText = video.muted ? '🔇 Tắt tiếng' : '🔊 Bật tiếng';
    }
}

// CART & CHECKOUT LOGIC
function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const badge = document.getElementById('cart-count-badge');
    const drawerCount = document.getElementById('cart-item-count-text');
    if (badge) badge.innerText = totalItems;
    if (drawerCount) drawerCount.innerText = totalItems;
}

function addToCart(productId, qty = 1, cardMsg = '') {
    const prod = products.find(p => p.id === productId);
    if (!prod) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += qty;
        if (cardMsg) existing.cardMsg = cardMsg;
    } else {
        cart.push({ ...prod, qty, cardMsg });
    }

    saveState();
    updateCartBadge();
    showToast(`Đã thêm "${prod.title}" vào giỏ hàng!`);
}

function renderCartDrawer() {
    const container = document.getElementById('cart-items-container');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:40px 0; color:#64748b;">
                <p style="font-size:40px;">🧺</p>
                <p>Giỏ hàng của bạn đang trống!</p>
            </div>
        `;
    } else {
        container.innerHTML = cart.map(item => `
            <div style="display:flex; gap:12px; margin-bottom:16px; padding-bottom:16px; border-bottom:1px solid #e2e8f0;">
                <img src="${item.image}" style="width:70px; height:70px; object-fit:cover; border-radius:8px;">
                <div style="flex:1;">
                    <h4 style="font-size:14px; font-weight:700;">${item.title}</h4>
                    <p style="color:#e11d48; font-weight:800; font-size:14px;">${formatCurrency(item.price)}</p>
                    ${item.cardMsg ? `<p style="font-size:11px; color:#854d0e; font-style:italic;">💌 Thiệp: "${item.cardMsg}"</p>` : ''}
                    <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
                        <button onclick="updateCartQty('${item.id}', -1)" style="padding:2px 8px;">-</button>
                        <span style="font-weight:700;">${item.qty}</span>
                        <button onclick="updateCartQty('${item.id}', 1)" style="padding:2px 8px;">+</button>
                        <button onclick="removeFromCart('${item.id}')" style="color:#ef4444; border:none; background:none; cursor:pointer; margin-left:auto;">Xóa</button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    calculateCartTotals();
}

function updateCartQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    }
    saveState();
    updateCartBadge();
    renderCartDrawer();
}

function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveState();
    updateCartBadge();
    renderCartDrawer();
}

function calculateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = 0;

    if (currentVoucher === 'HOA50K' && subtotal >= 300000) discount = 50000;
    if (currentVoucher === 'FREESHIP') discount = 30000;
    if (currentVoucher === 'BLOOM10') discount = Math.round(subtotal * 0.1);

    const total = Math.max(0, subtotal - discount);

    document.getElementById('summary-subtotal').innerText = formatCurrency(subtotal);
    const rowDisc = document.getElementById('row-discount');
    if (discount > 0) {
        rowDisc.style.display = 'flex';
        document.getElementById('summary-discount').innerText = `-${formatCurrency(discount)}`;
    } else {
        rowDisc.style.display = 'none';
    }
    document.getElementById('summary-total').innerText = formatCurrency(total);
}

function claimVoucher(code) {
    currentVoucher = code;
    showToast(`Đã lưu mã giảm giá "${code}"!`);
}

function applyCartVoucher() {
    const code = document.getElementById('cart-voucher-code').value.trim().toUpperCase();
    if (!code) return;
    currentVoucher = code;
    calculateCartTotals();
    document.getElementById('voucher-msg').innerText = `✓ Đã áp dụng mã "${code}" thành công!`;
}

function toggleCartDrawer(show) {
    const drawer = document.getElementById('cart-drawer-overlay');
    if (show) {
        renderCartDrawer();
        drawer.classList.remove('hidden');
    } else {
        drawer.classList.add('hidden');
    }
}

// MODAL CONTROLS
function closeModal(modalId) {
    document.getElementById(modalId).classList.add('hidden');
}

function openProductDetail(productId) {
    const p = products.find(prod => prod.id === productId);
    if (!p) return;

    document.getElementById('modal-product-img').src = p.image;
    document.getElementById('modal-product-category').innerText = p.categoryName;
    document.getElementById('modal-product-title').innerText = p.title;
    document.getElementById('modal-product-price').innerText = formatCurrency(p.price);
    document.getElementById('modal-product-old-price').innerText = p.oldPrice ? formatCurrency(p.oldPrice) : '';
    document.getElementById('modal-product-desc').innerText = p.meaning;
    document.getElementById('modal-card-text').value = '';

    document.getElementById('btn-add-to-cart-modal').onclick = () => {
        const qty = parseInt(document.getElementById('modal-qty-input').value) || 1;
        const msg = document.getElementById('modal-card-text').value;
        addToCart(p.id, qty, msg);
        closeModal('product-detail-modal');
    };

    document.getElementById('product-detail-modal').classList.remove('hidden');
}

function openCheckoutModal() {
    if (cart.length === 0) {
        alert('Giỏ hàng của bạn đang trống! Vui lòng chọn hoa trước khi thanh toán.');
        return;
    }
    toggleCartDrawer(false);

    // Auto-fill logged in user info if available
    if (currentUser) {
        document.getElementById('co-name').value = currentUser.name;
        document.getElementById('co-phone').value = currentUser.phone || '';
        document.getElementById('co-address').value = currentUser.address || '';
    }

    // Set default date tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.getElementById('co-date').valueAsDate = tomorrow;

    // Calculate total for VietQR
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = currentVoucher === 'HOA50K' ? 50000 : 0;
    const total = Math.max(0, subtotal - discount);
    const orderNo = 'HOA' + Math.floor(1000 + Math.random() * 9000);

    document.getElementById('vq-amount').innerText = formatCurrency(total);
    document.getElementById('vq-memo').innerText = orderNo;

    // VietQR image generation URL
    const qrUrl = `https://img.vietqr.io/image/MB-999988886666-compact2.png?amount=${total}&addInfo=${orderNo}&accountName=BLOOMIFY%20FLOWER%20STORE`;
    document.getElementById('vietqr-img').src = qrUrl;

    document.getElementById('checkout-modal').classList.remove('hidden');
}

function togglePayDetail(method) {
    const box = document.getElementById('pay-detail-vietqr');
    box.style.display = (method === 'vietqr') ? 'block' : 'none';
}

function handlePlaceOrder(event) {
    event.preventDefault();

    const name = document.getElementById('co-name').value;
    const phone = document.getElementById('co-phone').value;
    const address = document.getElementById('co-address').value;
    const date = document.getElementById('co-date').value;
    const time = document.getElementById('co-time').value;
    const cardMsg = document.getElementById('co-card-msg').value;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = currentVoucher === 'HOA50K' ? 50000 : 0;
    const total = Math.max(0, subtotal - discount);

    const newOrder = {
        id: document.getElementById('vq-memo').innerText || ('HOA' + Math.floor(1000 + Math.random() * 9000)),
        customerEmail: currentUser ? currentUser.email : 'guest@bloomify.vn',
        customerName: name,
        phone: phone,
        address: address,
        deliveryDate: date,
        deliveryTime: time,
        cardMsg: cardMsg,
        items: [...cart],
        total: total,
        status: 'wc-crafting-flowers',
        statusText: '🌸 Đang cắm hoa',
        paymentMethod: 'VietQR Auto',
        createdAt: new Date().toLocaleString('vi-VN')
    };

    orders.unshift(newOrder);
    cart = []; // empty cart
    saveState();
    updateCartBadge();
    closeModal('checkout-modal');

    // Launch Confetti
    if (typeof confetti === 'function') {
        confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }

    alert(`🎉 ĐẶT HOA THÀNH CÔNG!\nMã đơn: ${newOrder.id}\nTiệm hoa Bloomify đang chuẩn bị hoa và soạn thiệp chúc mừng cho bạn!`);
    openMyOrdersModal();
    renderAdminOrders();
}

function openMyOrdersModal() {
    const container = document.getElementById('my-orders-list-container');
    if (!container) return;

    // Filter orders if user logged in
    let userOrders = orders;
    if (currentUser && currentUser.role !== 'admin') {
        userOrders = orders.filter(o => o.customerEmail === currentUser.email || o.customerName === currentUser.name);
    }

    if (userOrders.length === 0) {
        container.innerHTML = '<p>Bạn chưa có đơn hàng nào.</p>';
    } else {
        container.innerHTML = userOrders.map(o => `
            <div style="background:#f8fafc; border:1px solid #e2e8f0; padding:16px; border-radius:12px; margin-bottom:16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <strong style="color:#e11d48; font-size:16px;">Mã Đơn: ${o.id}</strong>
                    <span style="background:#fef08a; color:#854d0e; padding:4px 10px; border-radius:20px; font-weight:700; font-size:12px;">${o.statusText}</span>
                </div>
                <p><strong>Người nhận:</strong> ${o.customerName} - ${o.phone}</p>
                <p><strong>Hẹn ngày giao:</strong> ${o.deliveryDate} (${o.deliveryTime})</p>
                ${o.cardMsg ? `<p style="color:#be185d; font-style:italic;">💌 Lời chúc thiệp: "${o.cardMsg}"</p>` : ''}
                <div style="margin:10px 0; border-top:1px dashed #cbd5e1; padding-top:10px;">
                    ${o.items.map(i => `<div style="font-size:13px;">• ${i.title} (x${i.qty})</div>`).join('')}
                </div>
                <p style="text-align:right; font-weight:800; font-size:16px; color:#be185d;">Tổng: ${formatCurrency(o.total)}</p>
            </div>
        `).join('');
    }

    document.getElementById('my-orders-modal').classList.remove('hidden');
}

// ADMIN DASHBOARD LOGIC
function renderAdminOrders() {
    const recentTbody = document.getElementById('admin-recent-orders-table');
    const fullTbody = document.getElementById('admin-full-orders-table');
    const countBadge = document.getElementById('admin-order-count-badge');

    if (countBadge) countBadge.innerText = orders.length;

    const rowsHtml = orders.map(o => `
        <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.customerName}<br><small style="color:#64748b;">${o.phone}</small></td>
            <td>${o.deliveryDate}<br><small>${o.deliveryTime}</small></td>
            <td><em style="color:#be185d;">"${o.cardMsg || 'Không thiệp'}"</em></td>
            <td>${formatCurrency(o.total)}</td>
            <td>
                <select onchange="updateOrderStatus('${o.id}', this.value)" style="padding:4px 8px; border-radius:6px;">
                    <option value="wc-pending" ${o.status==='wc-pending'?'selected':''}>Chờ xác nhận</option>
                    <option value="wc-crafting-flowers" ${o.status==='wc-crafting-flowers'?'selected':''}>🌸 Đang cắm hoa</option>
                    <option value="wc-delivering-flowers" ${o.status==='wc-delivering-flowers'?'selected':''}>🛵 Đang giao hoa</option>
                    <option value="wc-completed" ${o.status==='wc-completed'?'selected':''}>✅ Đã hoàn thành</option>
                </select>
            </td>
            <td><button onclick="deleteOrder('${o.id}')" style="color:#ef4444; border:none; background:none; cursor:pointer;">Xóa</button></td>
        </tr>
    `).join('');

    if (recentTbody) recentTbody.innerHTML = rowsHtml;
    if (fullTbody) fullTbody.innerHTML = orders.map(o => `
        <tr>
            <td><strong>${o.id}</strong></td>
            <td>${o.customerName}<br>${o.phone}</td>
            <td>${o.address}<br><strong>${o.deliveryDate} (${o.deliveryTime})</strong></td>
            <td><em style="color:#be185d;">"${o.cardMsg || 'Không thiệp'}"</em></td>
            <td>${o.items.map(i => i.title + ' (x' + i.qty + ')').join(', ')}</td>
            <td><strong>${formatCurrency(o.total)}</strong></td>
            <td>
                <select onchange="updateOrderStatus('${o.id}', this.value)" style="padding:4px 8px; border-radius:6px;">
                    <option value="wc-pending" ${o.status==='wc-pending'?'selected':''}>Chờ xác nhận</option>
                    <option value="wc-crafting-flowers" ${o.status==='wc-crafting-flowers'?'selected':''}>🌸 Đang cắm hoa</option>
                    <option value="wc-delivering-flowers" ${o.status==='wc-delivering-flowers'?'selected':''}>🛵 Đang giao hoa</option>
                    <option value="wc-completed" ${o.status==='wc-completed'?'selected':''}>✅ Đã hoàn thành</option>
                </select>
            </td>
        </tr>
    `).join('');
}

function updateOrderStatus(orderId, newStatus) {
    const o = orders.find(ord => ord.id === orderId);
    if (o) {
        o.status = newStatus;
        if (newStatus === 'wc-crafting-flowers') o.statusText = '🌸 Đang cắm hoa';
        if (newStatus === 'wc-delivering-flowers') o.statusText = '🛵 Đang giao hoa';
        if (newStatus === 'wc-completed') o.statusText = '✅ Đã hoàn thành';
        if (newStatus === 'wc-pending') o.statusText = 'Chờ xác nhận';
        saveState();
        showToast(`Đã cập nhật trạng thái đơn ${orderId} thành "${o.statusText}"`);
    }
}

function deleteOrder(orderId) {
    if (confirm(`Bạn có chắc muốn xóa đơn hàng ${orderId}?`)) {
        orders = orders.filter(o => o.id !== orderId);
        saveState();
        renderAdminOrders();
    }
}

function renderAdminProducts() {
    const tbody = document.getElementById('admin-products-table');
    if (!tbody) return;

    tbody.innerHTML = products.map(p => `
        <tr>
            <td><img src="${p.image}" style="width:50px; height:50px; object-fit:cover; border-radius:6px;"></td>
            <td><strong>${p.title}</strong></td>
            <td>${p.categoryName}</td>
            <td>${formatCurrency(p.price)}</td>
            <td>${p.stock} bó</td>
            <td>${p.soldCount}</td>
            <td>
                <button onclick="deleteProduct('${p.id}')" style="color:#ef4444; border:none; background:none; cursor:pointer;">Xóa</button>
            </td>
        </tr>
    `).join('');
}

function renderAdminUsers() {
    const tbody = document.getElementById('admin-users-table');
    if (!tbody) return;

    tbody.innerHTML = users.map(u => `
        <tr>
            <td><strong>${u.name}</strong></td>
            <td>${u.email}</td>
            <td>${u.phone || 'Chưa cập nhật'}</td>
            <td>${u.address || '—'}</td>
            <td>
                <select onchange="updateUserRole('${u.id}', this.value)" style="padding:4px 8px; border-radius:6px;">
                    <option value="customer" ${u.role==='customer'?'selected':''}>🌸 Khách Hàng (Customer)</option>
                    <option value="admin" ${u.role==='admin'?'selected':''}>👑 Quản Trị Viên (Admin)</option>
                </select>
            </td>
            <td><small style="color:#64748b;">${u.permissions}</small></td>
        </tr>
    `).join('');
}

function updateUserRole(userId, newRole) {
    const u = users.find(usr => usr.id === userId);
    if (u) {
        u.role = newRole;
        u.roleName = newRole === 'admin' ? '👑 Quản Trị Viên (Administrator)' : '🌸 Khách Hàng VIP (Customer)';
        u.permissions = newRole === 'admin' ? 'Toàn quyền Admin' : 'Mua hàng cá nhân';
        saveState();
        showToast(`Đã thay đổi vai trò của ${u.name} thành "${newRole.toUpperCase()}"`);
    }
}

function deleteProduct(id) {
    if (confirm('Xóa sản phẩm hoa này khỏi cửa hàng?')) {
        products = products.filter(p => p.id !== id);
        saveState();
        renderProducts();
        renderAdminProducts();
    }
}

function openAddProductModal() {
    document.getElementById('add-product-modal').classList.remove('hidden');
}

function handleAddProductSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('ap-name').value;
    const cat = document.getElementById('ap-category').value;
    const price = parseFloat(document.getElementById('ap-price').value);
    const oldPrice = parseFloat(document.getElementById('ap-old-price').value) || null;
    const image = document.getElementById('ap-image').value;
    const desc = document.getElementById('ap-desc').value;

    const catNameMap = {
        'sinh-nhat': 'Hoa Sinh Nhật',
        'khai-truong': 'Hoa Khai Trương',
        'tinh-yeu': 'Hoa Tình Yêu',
        'lan-ho-diep': 'Lan Hồ Điệp',
        'gio-hoa': 'Giỏ Hoa Cao Cấp'
    };

    const newProd = {
        id: 'fl-' + Math.floor(100 + Math.random() * 900),
        title: name,
        category: cat,
        categoryName: catNameMap[cat] || 'Hoa Tươi',
        price: price,
        oldPrice: oldPrice,
        rating: 5.0,
        soldCount: 0,
        image: image,
        meaning: desc || 'Hoa tươi chọn lọc nghệ thuật.',
        isFlashSale: false,
        stock: 20
    };

    products.unshift(newProd);
    saveState();
    renderProducts();
    renderAdminProducts();
    closeModal('add-product-modal');
    showToast(`Đã thêm sản phẩm "${name}" thành công!`);
}

// EVENT LISTENERS & INIT
document.addEventListener('DOMContentLoaded', () => {
    // Category chips click
    document.querySelectorAll('.cat-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            activeCategory = e.target.dataset.category;
            renderProducts();
        });
    });

    // Toggle Role Button with Auth Guard
    document.getElementById('btn-toggle-role').addEventListener('click', () => toggleRoleView());

    // Open Cart Drawer
    document.getElementById('btn-open-cart').addEventListener('click', () => toggleCartDrawer(true));

    // Open My Orders
    document.getElementById('btn-my-orders').addEventListener('click', openMyOrdersModal);

    // Admin nav tabs
    document.querySelectorAll('.admin-nav-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.admin-nav-item').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const tab = btn.dataset.tab;
            document.querySelectorAll('.admin-tab-pane').forEach(pane => pane.classList.add('hidden'));
            document.getElementById(`admin-tab-${tab}`).classList.remove('hidden');
        });
    });

    // Initial render & Auth check (Clear old cached products from localStorage to force local images)
    localStorage.removeItem('bloomify_products');
    products = INITIAL_PRODUCTS;
    setupLiveSearch();
    updateAuthUI();
    renderProducts();
    renderFlashSale();
    renderTikTokReels();
    updateCartBadge();
});

function changeQty(delta) {
    const input = document.getElementById('modal-qty-input');
    let val = parseInt(input.value) || 1;
    val = Math.max(1, val + delta);
    input.value = val;
}

function scrollToShop() {
    document.getElementById('shop-section').scrollIntoView({ behavior: 'smooth' });
}
