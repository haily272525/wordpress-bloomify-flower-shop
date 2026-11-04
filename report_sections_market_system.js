const { p, h1, h2, h3, h4, bullet, callout, table, pageBreak } = require('./docx_builder_helpers');

function getMarketAndSystemSections() {
    let xml = '';

    // =========================================================================
    // CHƯƠNG 2. NGHIÊN CỨU THỊ TRƯỜNG VÀ KHÁCH HÀNG
    // =========================================================================
    xml += h1('CHƯƠNG 2. NGHIÊN CỨU THỊ TRƯỜNG VÀ KHÁCH HÀNG');

    xml += h2('2.1. Bối cảnh thị trường hoa tươi trực tuyến Việt Nam 2026');
    xml += p('Theo số liệu thống kê của Hiệp hội Thương mại điện tử Việt Nam (VECOM) và Kantar Worldpanel năm 2025 - 2026, quy mô thị trường quà tặng và hoa tươi tại Việt Nam ước đạt 420 triệu USD, trong đó kênh bán hàng trực tuyến chiếm gần 28% và duy trì tốc độ tăng trưởng kép hàng năm (CAGR) ấn tượng ở mức 21.5%. Riêng tại địa bàn Thủ đô Hà Nội, nhu cầu hoa tươi nghệ thuật phục vụ các dịp sinh nhật, kỷ niệm, lễ hội, sự kiện doanh nghiệp và ngoại giao đạt hơn 12.000 đơn hàng/ngày.');

    xml += p('Tuy nhiên, hành vi người tiêu dùng đã có sự dịch chuyển căn bản sau đại dịch:');
    xml += bullet('Yêu cầu giao hỏa tốc: Hơn 68% khách hàng đặt hoa trong tình thế gấp (cần giao trong vòng 1 - 2 giờ để kịp buổi tiệc sinh nhật hoặc lễ khai trương sáng sớm).');
    xml += bullet('Đòi hỏi tính minh bạch về hoa thực tế: Có tới 82% người tiêu dùng e ngại việc "nhận hoa không giống ảnh mẫu trên mạng". Khách hàng sẵn sàng chi trả thêm để được duyệt ảnh chụp thật trước khi hoa được chuyển giao.');
    xml += bullet('Thanh toán không tiền mặt qua mã QR: 85% người mua sắm hoa tươi ưu tiên quét mã VietQR tự động để thanh toán nhanh chóng, an toàn và bảo mật.');

    xml += h2('2.2. Phân tích đối thủ cạnh tranh trực tiếp và gián tiếp');
    xml += p('Nhóm nghiên cứu đã tiến hành khảo sát và đánh giá 4 nhóm đối thủ tiêu biểu hiện có trên thị trường:');

    const compHeaders = ['Tiêu chí so sánh', 'Dalat Hasfarm Online', 'FlowerCorner.vn', 'Potico.vn', 'Shopee / GrabFood', 'Sàn TMĐT HIULY'];
    const compRows = [
        [
            'Mô hình vận hành',
            'Chuỗi cửa hàng sở hữu trực tiếp',
            'Mô hình đại lý liên kết',
            'Cửa hàng hoa trực tuyến tự cắm',
            'Sàn TMĐT tổng hợp đa ngành',
            'Sàn TMĐT đa tiệm hoa nghệ thuật (O2O)'
        ],
        [
            'Khả năng định vị tiệm gần (GPS)',
            'Không (chỉ chọn tỉnh/thành)',
            'Không (chọn quận hành chính)',
            'Không (giao từ 1 kho trung tâm)',
            'Có (GrabFood) / Không (Shopee)',
            'Có GPS tự động (<80km, sắp xếp theo km)'
        ],
        [
            'Tốc độ giao hoa cam kết',
            '2 - 4 giờ hoặc theo ngày',
            '2 - 3 giờ',
            '3 - 5 giờ',
            'Giao đồ ăn nhanh, hoa hạn chế',
            'Hỏa tốc 45 phút – 2 giờ từ tiệm gần nhất'
        ],
        [
            'Quy trình chụp ảnh thật gửi duyệt',
            'Không có tính năng này',
            'Có gửi qua Zalo (thủ công)',
            'Không cam kết',
            'Không có',
            'Cam kết 100% duyệt ảnh thật trên web/Zalo'
        ],
        [
            'Đa dạng phong cách Florist',
            'Đồng nhất 1 phong cách',
            'Khá đa dạng',
            'Giới hạn theo catalogue',
            'Phân mảnh, khó kiểm soát chất lượng',
            'Hội tụ 15+ Florist danh tiếng, phong cách độc quyền'
        ],
        [
            'Trải nghiệm công nghệ',
            'Web WordPress truyền thống',
            'Web WooCommerce cơ bản',
            'Giao diện hiện đại',
            'Ứng dụng di động phức tạp',
            'Web SPA chuẩn Shopee, mượt mà, không giật lag'
        ],
        [
            'Thanh toán trực tuyến',
            'Thẻ nội địa, OnePay',
            'Chuyển khoản, MoMo',
            'VNPAY, Thẻ tín dụng',
            'ShopeePay, Thẻ, COD',
            'VietQR Napas247 tự động 3 giây + COD'
        ]
    ];
    xml += table(compHeaders, compRows, [1600, 1500, 1500, 1500, 1500, 1600]);

    xml += callout('Đánh giá lợi thế cạnh tranh của HIULY',
        'HIULY kết hợp hoàn hảo giữa tính Đa dạng phong cách của mô hình Sàn và Tốc độ hỏa tốc của mô hình O2O dựa trên GPS, lấp đầy hoàn toàn khoảng trống thị trường mà các đối thủ lớn chưa giải quyết được.');

    xml += h2('2.3. Chân dung khách hàng mục tiêu (Customer Personas)');
    xml += p('Hệ thống xác định 3 chân dung khách hàng cốt lõi định hình mọi tính năng phần mềm:');

    const personaHeaders = ['Thuộc tính Persona', 'Persona 1: Dân công sở bận rộn', 'Persona 2: Giới trẻ Gen Z sành điệu', 'Persona 3: Doanh nghiệp / Tổ chức'];
    const personaRows = [
        [
            'Họ tên & Tuổi',
            'Anh Trần Minh Tuấn (30 tuổi)',
            'Chị Lê Thanh Hà (24 tuổi)',
            'Chị Nguyễn Mai Lan (38 tuổi)'
        ],
        [
            'Nghề nghiệp & Thu nhập',
            'Trưởng phòng Marketing (25 - 35 triệu/tháng)',
            'Sáng tạo nội dung / TikToker (12 - 18 triệu/tháng)',
            'Trưởng phòng Hành chính - Nhân sự'
        ],
        [
            'Nơi sinh sống',
            'Căn hộ Times City, Quận Hai Bà Trưng, Hà Nội',
            'Quận Cầu Giấy, TP. Hà Nội',
            'Tập đoàn Tài chính, Quận Hoàn Kiếm, Hà Nội'
        ],
        [
            'Mục tiêu mua hoa',
            'Tặng vợ kỷ niệm ngày cưới hoặc tặng sếp khẩn cấp.',
            'Tặng bạn thân dịp sinh nhật; chụp ảnh check-in sống ảo.',
            'Đặt hoa định kỳ khai trương đối tác, đại hội cổ đông.'
        ],
        [
            'Nỗi đau (Pain points)',
            'Bận họp triền miên, hay nhớ ra muộn; sợ hoa giao chậm hỏng sự kiện; sợ hoa nhận về không giống ảnh.',
            'Ngân sách có hạn; ghét giao diện web cổ lỗ; cần hoa tone màu lạ (pastel, vintage); sợ hoa dập nát.',
            'Cần hóa đơn VAT chuẩn chỉ; cần đảm bảo độ tươi đại sảnh nhiều ngày; cần quy trình duyệt đơn minh bạch.'
        ],
        [
            'Tính năng HIULY giải quyết',
            '• Định vị tiệm hoa cách 2km giao trong 45p.\n• Duyệt ảnh chụp thật trước khi ship.\n• Quét VietQR 3 giây không cần nhập số tài khoản.',
            '• Slideshow hoa tươi nghệ thuật bắt mắt.\n• Săn voucher HIULYNEW10 giảm 10%.\n• Hộp nhập thiệp chúc mừng nắn nót.',
            '• Danh mục Lan Hồ Điệp VIP đại sảnh.\n• Phân tách đơn tự động cho các chi nhánh.\n• Hotline CSKH ưu tiên 24/7.'
        ]
    ];
    xml += table(personaHeaders, personaRows, [1800, 2500, 2500, 2400]);

    xml += h2('2.4. Chiến lược định vị thương hiệu và giá trị cốt lõi');
    xml += p('HIULY định vị tại giao điểm chiến lược: "Chất lượng nghệ thuật hoa tuyển chọn đỉnh cao" và "Tốc độ phục vụ hỏa tốc tức thời dựa trên công nghệ".');
    xml += bullet('Định vị sản phẩm: "Không chỉ là hoa – mà là tác phẩm nghệ thuật trao gửi niềm tin".');
    xml += bullet('Bốn trụ cột giá trị cốt lõi (4 Pillars of Value):');
    xml += bullet('1. Tươi mới cắt cành 100%: Tuyển chọn hoa sớm mai từ nông trại Đà Lạt & nhà vườn nhập khẩu, giữ tươi 3 - 5 ngày.', 1);
    xml += bullet('2. Hỏa tốc từ tiệm gần nhất: Ứng dụng GPS tìm kiếm tiệm hoa trong bán kính <80km, giao chỉ từ 45 phút.', 1);
    xml += bullet('3. Xem ảnh thật trước khi giao: Minh bạch tuyệt đối, xóa tan nỗi sợ mua hoa online.', 1);
    xml += bullet('4. Trọn gói cảm xúc: Tặng thiệp in trang trọng, bảo hiểm đơn hàng hoàn tiền 100% nếu phát sinh lỗi.', 1);
    xml += pageBreak();

    // =========================================================================
    // CHƯƠNG 3. PHÂN TÍCH HỆ THỐNG THƯƠNG MẠI ĐIỆN TỬ
    // =========================================================================
    xml += h1('CHƯƠNG 3. PHÂN TÍCH HỆ THỐNG THƯƠNG MẠI ĐIỆN TỬ');

    xml += h2('3.1. Phân tích quy trình nghiệp vụ tổng thể');
    xml += p('Quy trình nghiệp vụ của sàn HIULY được chuẩn hóa qua 6 giai đoạn liên hoàn từ đặt hàng đến hậu mãi:');
    xml += bullet('Bước 1: Tiếp nhận nhu cầu & Định vị: Khách hàng truy cập sàn, hệ thống tự động xin quyền định vị GPS (Geolocation API) hoặc khách chọn quận/huyện từ danh sách. Hệ thống lọc danh sách tiệm hoa đối tác và sản phẩm theo khoảng cách thực tế.');
    xml += bullet('Bước 2: Tuyển chọn hoa & Cá nhân hóa: Khách hàng duyệt slideshow hoa tươi, bộ lọc danh mục (Sinh nhật, Khai trương, Tình yêu...), chọn kích thước (Tiêu chuẩn/Bó lớn/Khổng lồ) và nhập lời chúc thiệp mừng.');
    xml += bullet('Bước 3: Đặt hàng & Phân tách đơn hàng đa shop: Khách hàng nhập thông tin người nhận, chọn khung giờ giao hỏa tốc. Nếu giỏ hàng chứa sản phẩm từ nhiều shop khác nhau, hệ thống tự động phân tách thành các đơn hàng con riêng biệt gắn với mã tiệm hoa tương ứng.');
    xml += bullet('Bước 4: Thanh toán tự động: Khách quét mã VietQR Napas247 (tự sinh mã kèm số tiền và nội dung chuyển khoản) hoặc chọn COD. Hệ thống ghi nhận trạng thái "Chờ xác nhận".');
    xml += bullet('Bước 5: Thợ cắm hoa thực hiện & Gửi ảnh thật: Tiệm hoa đối tác nhận thông báo, tiến hành tuyển hoa tươi và cắm theo chuẩn mẫu. Florist chụp 3 tấm ảnh thực tế gửi khách hàng duyệt. Khách bấm duyệt trên hệ thống mới kích hoạt shipper giao.');
    xml += bullet('Bước 6: Giao hỏa tốc & Đánh giá: Shipper vận chuyển bằng túi giữ ẩm chuyên dụng trong 45p - 2h. Người nhận ký nhận, khách hàng đánh giá sao và gửi nhận xét lên sàn.');

    xml += h2('3.2. Hệ thống quy tắc nghiệp vụ (Business Rules - BR01 đến BR15)');
    xml += p('Hệ thống phần mềm được ràng buộc chặt chẽ bởi 15 quy tắc nghiệp vụ cốt lõi sau:');

    const brHeaders = ['Mã BR', 'Tên quy tắc nghiệp vụ', 'Mô tả chi tiết và ràng buộc xử lý', 'Phân hệ áp dụng'];
    const brRows = [
        [
            'BR01',
            'Quy tắc lọc bán kính GPS',
            'Sàn chỉ hiển thị và cho phép đặt hàng từ các tiệm hoa đối tác có khoảng cách địa lý dưới 80km tính từ tọa độ người nhận (sử dụng công thức Haversine). Tiệm >80km bị ẩn để đảm bảo độ tươi của hoa.',
            'Tìm kiếm & Trang chủ'
        ],
        [
            'BR02',
            'Quy tắc tính giá theo phân loại size',
            'Mỗi sản phẩm có giá gốc ứng với size "Tiêu chuẩn". Nếu khách chọn "Bó lớn" tự động cộng thêm 150.000₫; chọn "Bó khổng lồ" tự động cộng thêm 350.000₫ vào đơn giá sản phẩm.',
            'Trang chi tiết (PDP)'
        ],
        [
            'BR03',
            'Quy tắc tặng thiệp chúc mừng',
            'Mỗi bó hoa được miễn phí 01 thiệp chúc mừng in cao cấp. Nội dung thiệp giới hạn tối đa 300 ký tự. Nếu khách bỏ trống, tiệm hoa mặc định gửi thiệp trơn có hoa văn sang trọng.',
            'Trang chi tiết (PDP)'
        ],
        [
            'BR04',
            'Quy tắc áp dụng mã giảm giá (Voucher)',
            'Mỗi đơn hàng chỉ áp dụng tối đa 01 voucher giảm giá (ví dụ HIULYNEW10 giảm 10% tối đa 100k, FREESHIP50K giảm 50k phí ship cho đơn từ 499k). Không áp dụng cộng dồn voucher cùng loại.',
            'Giỏ hàng & Thanh toán'
        ],
        [
            'BR05',
            'Quy tắc phân tách đơn hàng đa tiệm',
            'Khi giỏ hàng có hoa từ 2 tiệm hoa trở lên, hệ thống phải tự động phân tách thành các đơn hàng con riêng biệt (Sub-orders). Mỗi đơn con có mã riêng, tính phí ship riêng và gửi độc lập về tiệm hoa đó.',
            'Thanh toán (Checkout)'
        ],
        [
            'BR06',
            'Quy tắc sinh mã VietQR Napas247',
            'Mã VietQR được tạo động qua API VietQR chuẩn: Ngân hàng MBBank, số TK 999988886666, số tiền chính xác từng đồng, nội dung CK bắt buộc theo cú pháp "HOA" + Mã đơn hàng để đối soát tự động.',
            'Thanh toán (Payment)'
        ],
        [
            'BR07',
            'Quy tắc chụp ảnh thật trước khi giao',
            'Florist bắt buộc phải tải lên ít nhất 01 ảnh chụp thực tế thành phẩm trước khi chuyển đơn sang trạng thái "Đang giao". Khách hàng có quyền yêu cầu chỉnh sửa nếu hoa khác biệt trên 20% so với ảnh mẫu.',
            'Xử lý đơn hàng'
        ],
        [
            'BR08',
            'Quy tắc cam kết giao hỏa tốc 45p - 2h',
            'Đơn hàng chọn hình thức giao gấp 1 - 2H (+30.000₫) được gán cờ ưu tiên cao nhất (High Priority). Nếu giao trễ trên 30 phút vì lỗi của sàn/shipper, khách được hoàn 100% phụ phí giao hàng.',
            'Giao vận (Logistics)'
        ],
        [
            'BR09',
            'Quy tắc đổi trả & hoàn tiền 100%',
            'Khách hàng có quyền khiếu nại đổi bó hoa mới hoặc nhận lại 100% tiền trong vòng 24 giờ kể từ lúc nhận hàng nếu hoa bị héo úa, rụng cánh hoặc sai tone màu cam kết.',
            'Hậu mãi & Khiếu nại'
        ],
        [
            'BR10',
            'Quy tắc tính phí hoa hồng sàn (10%)',
            'Doanh thu thuần của tiệm hoa được tính bằng: Tổng giá trị sản phẩm bán ra trừ đi 10% phí hoa hồng sàn. Tiền cước vận chuyển được chuyển trả 100% cho đơn vị giao hàng/shipper.',
            'Tài chính & QL Tiệm'
        ],
        [
            'BR11',
            'Quy tắc kiểm duyệt sản phẩm mới',
            'Mọi mẫu hoa mới do tiệm hoa đối tác đăng tải lên hệ thống bắt buộc phải ở trạng thái "Chờ duyệt" (Pending). Chỉ sau khi Master Admin kiểm duyệt hình ảnh và nguồn gốc hoa thì sản phẩm mới hiển thị.',
            'Quản trị Admin'
        ],
        [
            'BR12',
            'Quy tắc đánh giá sao uy tín tiệm',
            'Chỉ những khách hàng đã có đơn hàng giao thành công mới được phép gửi đánh giá sao (1 - 5 sao) và bình luận. Điểm đánh giá của tiệm hoa là trung bình cộng của toàn bộ đánh giá thực tế.',
            'Đánh giá & Review'
        ],
        [
            'BR13',
            'Quy tắc bảo mật thông tin người nhận',
            'Đối với các đơn hàng gửi tặng bí mật (khách tick chọn "Gửi tặng ẩn danh"), hệ thống tuyệt đối không in tên và số điện thoại người đặt lên thiệp mừng và phiếu giao hàng.',
            'Bảo mật thông tin'
        ],
        [
            'BR14',
            'Quy tắc khóa đơn hàng đã xuất kho',
            'Khách hàng chỉ được phép hủy đơn hàng trực tuyến khi đơn ở trạng thái "Chờ xác nhận" hoặc "Đang cắm hoa". Khi đơn đã chuyển sang "Đang giao hàng", nút hủy đơn bị vô hiệu hóa.',
            'Quản lý đơn hàng'
        ],
        [
            'BR15',
            'Quy tắc chuyển dịch trạng thái đơn',
            'Trạng thái đơn hàng bắt buộc tuân theo chuỗi tuần tự: CHO_XAC_NHAN -> DANG_CAM_HOA -> CHO_DUYET_ANH -> DANG_GIAO -> DA_GIAO_THANH_CONG. Không được nhảy cóc trạng thái.',
            'Vận hành đơn hàng'
        ]
    ];
    xml += table(brHeaders, brRows, [800, 2200, 4800, 1400]);

    xml += h2('3.3. Xác định tác nhân hệ thống (Actors)');
    xml += p('Hệ thống nhận diện 4 tác nhân chính tham gia tương tác:');
    xml += bullet('1. Khách hàng (Customer): Bao gồm khách vãng lai và khách đã đăng ký tài khoản. Có quyền duyệt tìm hoa, lọc GPS, tùy biến thiệp mừng, đặt hàng, thanh toán VietQR, theo dõi đơn và đánh giá.');
    xml += bullet('2. Chủ tiệm hoa (Florist/Vendor): Quản lý gian hàng riêng trên sàn, cập nhật mẫu hoa, nhận đơn phân bổ, cập nhật tiến độ cắm hoa, tải ảnh thật gửi khách duyệt và theo dõi doanh thu.');
    xml += bullet('3. Nhân viên giao hàng (Shipper Partner): Tiếp nhận đơn hàng sau khi khách duyệt ảnh thật, nhận hoa từ tiệm và vận chuyển hỏa tốc đến tay người nhận, cập nhật bằng chứng giao nhận.');
    xml += bullet('4. Quản trị viên sàn (Master Admin): Quản trị toàn bộ người dùng, phê duyệt gian hàng tiệm hoa, kiểm duyệt sản phẩm, đối soát tài chính hoa hồng và giải quyết khiếu nại.');

    xml += h2('3.4. Mô hình Use Case');
    xml += p('Hệ thống bao gồm 4 phân hệ Use Case chính:');
    xml += bullet('Phân hệ 1 - Mua sắm & Tương tác khách hàng: Tìm kiếm hoa theo GPS, xem Slideshow 2.5s, xem trang gian hàng riêng (Storefront), xem chi tiết hoa (PDP), chọn kích thước, nhập thiệp chúc mừng, lưu voucher.');
    xml += bullet('Phân hệ 2 - Giỏ hàng & Thanh toán: Thêm vào giỏ, phân tách đơn hàng đa tiệm, chọn khung giờ giao hỏa tốc, quét mã VietQR tự động, thanh toán COD.');
    xml += bullet('Phân hệ 3 - Xử lý đơn hàng & Tiến độ cắm hoa: Theo dõi đơn hàng thời gian thực (5 bước tiến độ), duyệt ảnh chụp thực tế, chat tư vấn với thợ cắm hoa.');
    xml += bullet('Phân hệ 4 - Quản trị sàn & Gian hàng đối tác: Quản lý 15 tiệm hoa, CRUD 36 mẫu hoa, đối soát tài chính hoa hồng 10%, quản trị đánh giá review.');

    xml += h2('3.5. Đặc tả Use Case chi tiết (theo mẫu Phụ lục 2 của đề cương)');
    xml += p('Dưới đây là 3 đặc tả Use Case trọng tâm của hệ thống:');

    // UC01
    xml += h3('Đặc tả UC01: Tìm kiếm hoa theo định vị GPS và Danh mục');
    const uc01Data = [
        ['Mục', 'Nội dung chi tiết'],
        ['Mã, tên use case', 'UC01 – Tìm kiếm hoa theo định vị GPS và Danh mục nghệ thuật'],
        ['Tác nhân', 'Khách hàng (Khách vãng lai hoặc Khách đã đăng nhập)'],
        ['Mô tả', 'Khách hàng định vị vị trí hiện tại để hệ thống tính khoảng cách và hiển thị các mẫu hoa từ tiệm hoa gần nhất (<80km).'],
        ['Tiền điều kiện', 'Khách hàng truy cập vào trang chủ sàn TMĐT HIULY.'],
        ['Hậu điều kiện', 'Danh sách sản phẩm được lọc và sắp xếp theo khoảng cách GPS tăng dần (tiệm gần nhất lên đầu).'],
        ['Luồng chính', '1. Khách hàng bấm nút "Lấy vị trí hiện tại của tôi" hoặc chọn quận/huyện từ danh sách.\n2. Trình duyệt kích hoạt Geolocation API lấy tọa độ kinh độ - vĩ độ của người dùng.\n3. Hệ thống áp dụng công thức Haversine tính khoảng cách từ tọa độ khách đến 15 tiệm hoa đối tác.\n4. Hệ thống lọc bỏ các tiệm hoa ngoài bán kính 80km (BR01).\n5. Khách hàng bấm chọn danh mục hoa (Sinh nhật, Khai trương, Tình yêu, Lan hồ điệp...).\n6. Hệ thống hiển thị danh sách sản phẩm tương ứng kèm huy hiệu khoảng cách (0km, 2.5km, 5km...) và nút "Ghé Shop".'],
        ['Luồng ngoại lệ', '2a. Người dùng từ chối quyền truy cập vị trí trên trình duyệt: Hệ thống mặc định lấy tọa độ trung tâm Quận Hoàn Kiếm, Hà Nội và hiển thị thông báo hướng dẫn.\n4a. Không tìm thấy tiệm hoa nào dưới 80km: Hệ thống hiển thị thông báo "Khu vực của bạn hiện chưa có tiệm hoa đối tác phục vụ hỏa tốc".'],
        ['Quy tắc nghiệp vụ', 'BR01 (Quy tắc lọc theo bán kính GPS <80km), BR12 (Xếp hạng sao tiệm hoa).'],
        ['Màn hình liên quan', 'SCR01 (Trang chủ sàn HIULY, Header định vị, Category Nav Bar).'],
        ['Yêu cầu đặc biệt', 'Thời gian tính toán khoảng cách và kết xuất danh sách dưới 0.3 giây.']
    ];
    xml += table(['Thuộc tính', 'Nội dung'], uc01Data, [2500, 6700]);

    // UC03
    xml += h3('Đặc tả UC03: Đặt hàng và Phân tách đơn hàng đa shop');
    const uc03Data = [
        ['Mục', 'Nội dung chi tiết'],
        ['Mã, tên use case', 'UC03 – Đặt hàng và Phân tách đơn hàng đa tiệm hoa'],
        ['Tác nhân', 'Khách hàng (chính), Hệ thống điều phối đơn hàng sàn (hệ thống)'],
        ['Mô tả', 'Khách hàng nhập thông tin nhận hoa, chọn khung giờ giao hỏa tốc và hệ thống tự động phân tách đơn hàng nếu giỏ hàng gồm nhiều tiệm hoa khác nhau.'],
        ['Tiền điều kiện', 'Giỏ hàng có ít nhất 01 sản phẩm hoa tươi.'],
        ['Hậu điều kiện', 'Các bản ghi đơn hàng con được tạo lập trong CSDL tương ứng với từng shop.'],
        ['Luồng chính', '1. Khách hàng mở Giỏ hàng (Cart Drawer) và bấm "Tiến hành Đặt hàng".\n2. Màn hình thanh toán (Checkout Modal) hiển thị danh sách sản phẩm phân nhóm theo từng shop.\n3. Khách nhập họ tên, số điện thoại người nhận, địa chỉ chi tiết và ghi chú giao hàng.\n4. Khách chọn khung giờ giao hàng (Sáng, Trưa, Chiều hoặc Hỏa tốc 1 - 2H +30k).\n5. Khách nhập mã giảm giá (Voucher) và bấm "Áp dụng" (BR04).\n6. Hệ thống kiểm tra giỏ hàng: nếu chứa sản phẩm từ nhiều shop, tự động phân tách thành các đơn hàng con (Sub-orders) riêng biệt (BR05).\n7. Khách chọn phương thức thanh toán (VietQR hoặc COD) và bấm "Xác nhận Đặt hàng".\n8. Hệ thống lưu trữ đơn hàng, gửi thông báo đến các tiệm hoa liên quan.'],
        ['Luồng ngoại lệ', '3a. Khách nhập thiếu số điện thoại hoặc sai định dạng: Báo lỗi đỏ tại ô nhập liệu.\n5a. Mã voucher hết hạn hoặc không đủ điều kiện: Báo lỗi "Mã không hợp lệ".'],
        ['Quy tắc nghiệp vụ', 'BR02 (Tính giá size), BR03 (In thiệp miễn phí), BR04 (Voucher), BR05 (Phân tách đơn), BR08 (Giao hỏa tốc).'],
        ['Màn hình liên quan', 'SCR04 (Giỏ hàng), SCR05 (Thanh toán đa shop).'],
        ['Yêu cầu đặc biệt', 'Phân tách đơn hàng phải đảm bảo tính toàn vẹn dữ liệu (Transaction Atomic).']
    ];
    xml += table(['Thuộc tính', 'Nội dung'], uc03Data, [2500, 6700]);

    // UC04
    xml += h3('Đặc tả UC04: Thanh toán trực tuyến tự động qua VietQR Napas247');
    const uc04Data = [
        ['Mục', 'Nội dung chi tiết'],
        ['Mã, tên use case', 'UC04 – Thanh toán trực tuyến tự động qua VietQR Napas247'],
        ['Tác nhân', 'Khách hàng (chính), Cổng thanh toán VietQR / Ngân hàng thụ hưởng (hệ thống ngoài)'],
        ['Mô tả', 'Khách hàng quét mã QR động để chuyển khoản thanh toán đơn hàng qua ngân hàng.'],
        ['Tiền điều kiện', 'Khách hàng đã hoàn tất bước nhập thông tin nhận hoa và chọn phương thức VietQR.'],
        ['Hậu điều kiện', 'Giao dịch thanh toán được ghi nhận; đơn hàng chuyển sang trạng thái "Chờ xác nhận".'],
        ['Luồng chính', '1. Khách hàng chọn phương thức "Chuyển khoản VietQR (Napas247)".\n2. Hệ thống gọi thuật toán tạo mã VietQR động chứa: Mã ngân hàng MBBank, Số TK 999988886666, Chủ TK HIULY FLOWER MARKETPLACE, Số tiền chính xác và Nội dung CK "HOA" + Mã đơn hàng (BR06).\n3. Màn hình hiển thị ảnh VietQR kèm thông tin chi tiết và nút "Sao chép số TK", "Sao chép số tiền".\n4. Khách mở ứng dụng ngân hàng di động bất kỳ quét mã QR và xác nhận chuyển khoản.\n5. Khách bấm "Tôi đã thanh toán thành công".\n6. Hệ thống chuyển hướng khách đến màn hình theo dõi đơn hàng thời gian thực.'],
        ['Luồng ngoại lệ', '4a. Khách hàng chuyển sai số tiền hoặc sai nội dung memo: Hệ thống hiển thị cảnh báo và hướng dẫn liên hệ Hotline 1900 6868 để nhân viên kế toán đối soát thủ công.'],
        ['Quy tắc nghiệp vụ', 'BR06 (Tạo mã VietQR), BR15 (Trạng thái đơn hàng).'],
        ['Màn hình liên quan', 'SCR05 (Thanh toán VietQR), SCR06 (Theo dõi tiến độ đơn hàng).'],
        ['Yêu cầu đặc biệt', 'Toàn bộ thông tin chuyển khoản hiển thị sắc nét, mã QR quét được trong điều kiện ánh sáng yếu.']
    ];
    xml += table(['Thuộc tính', 'Nội dung'], uc04Data, [2500, 6700]);

    xml += h2('3.6. Yêu cầu phi chức năng theo mô hình FURPS+');
    xml += bullet('F - Functionality (Tính năng): Đáp ứng đầy đủ quy trình mua sắm, định vị GPS, phân tách đơn, tạo mã VietQR, duyệt ảnh chụp thật và theo dõi đơn hàng.');
    xml += bullet('U - Usability (Tính khả dụng): Giao diện chuẩn phong cách Shopee hiện đại, màu sắc hoa tươi sang trọng (Rose/Burgundy), thời gian làm quen với người dùng mới dưới 2 phút; tối ưu 100% trên điện thoại di động.');
    xml += bullet('R - Reliability (Độ tin cậy): Tỷ lệ hoạt động liên tục (Uptime) đạt 99.9%, dữ liệu đơn hàng và giỏ hàng được lưu trữ bền vững (Local Persistence), không bao giờ bị mất giỏ hàng khi người dùng tải lại trang.');
    xml += bullet('P - Performance (Hiệu năng): Tốc độ tải trang đầu tiên dưới 1.5 giây, chuyển đổi giữa các view SPA tức thì trong 0.05 giây; thuật toán Haversine tính toán khoảng cách 15 tiệm hoa mất dưới 10ms.');
    xml += bullet('S - Supportability & Security (Bảo trì & Bảo mật): Mã nguồn phân tách rõ ràng (HTML ngữ nghĩa, CSS biến toàn cục, JS module hóa); bảo vệ thông tin người nhận quà ẩn danh (BR13); sẵn sàng mở rộng quy mô từ 15 lên 100 tiệm hoa.');
    xml += pageBreak();

    return xml;
}

module.exports = { getMarketAndSystemSections };

