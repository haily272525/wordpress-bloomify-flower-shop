const { p, h1, h2, h3, h4, bullet, callout, table, pageBreak } = require('./docx_builder_helpers');

function getIntroSections() {
    let xml = '';

    // =========================================================================
    // 1. TRANG BÌA (COVER PAGE)
    // =========================================================================
    xml += p('NGÂN HÀNG NHÀ NƯỚC VIỆT NAM', { align: 'center', bold: true, size: 28, color: '1E293B', noIndent: true, before: 100, after: 40 });
    xml += p('HỌC VIỆN NGÂN HÀNG', { align: 'center', bold: true, size: 32, color: '881337', noIndent: true, before: 40, after: 80 });
    xml += p('KHOA CÔNG NGHỆ THÔNG TIN VÀ KINH TẾ SỐ', { align: 'center', bold: true, size: 26, color: '1E293B', noIndent: true, before: 40, after: 40 });
    xml += p('BỘ MÔN THƯƠNG MẠI ĐIỆN TỬ', { align: 'center', bold: true, size: 24, color: 'BE185D', noIndent: true, before: 40, after: 400 });

    xml += p('----------------- *** -----------------', { align: 'center', color: '94A3B8', size: 22, noIndent: true, before: 40, after: 400 });

    xml += p('BÁO CÁO DỰ ÁN HỌC PHẦN', { align: 'center', bold: true, size: 32, color: '881337', noIndent: true, before: 200, after: 100 });
    xml += p('HỌC PHẦN: THƯƠNG MẠI ĐIỆN TỬ', { align: 'center', bold: true, size: 28, color: '1E293B', noIndent: true, before: 60, after: 300 });

    xml += p('ĐỀ TÀI:', { align: 'center', bold: true, size: 26, color: 'BE185D', noIndent: true, before: 200, after: 100 });
    xml += p('XÂY DỰNG SÀN THƯƠNG MẠI ĐIỆN TỬ HOA TƯƠI NGHỆ THUẬT ĐA CỬA HÀNG ĐIỀU PHỐI THEO ĐỊNH VỊ GPS THỜI GIAN THỰC (HIULY FLOWER MARKETPLACE)', {
        align: 'center', bold: true, size: 30, color: '881337', line: 400, noIndent: true, before: 100, after: 600
    });

    xml += p('Loại hình dự án: Sàn Thương mại điện tử O2O / B2B2C kết nối đa tiệm hoa thủ đô', { align: 'center', italic: true, size: 24, color: '475569', noIndent: true, before: 40, after: 500 });

    const infoTable = [
        ['Giảng viên hướng dẫn:', 'TS. Nguyễn Văn Hướng'],
        ['Học phần:', 'Thương Mại Điện Tử (Khoa CNTT & Kinh Tế Số)'],
        ['Nhóm thực hiện:', 'Nhóm 06 - Lớp TMĐT Khóa 24'],
        ['Thành viên nhóm:', 'Trần Đức Anh (Trưởng nhóm - 24A404001)\nLê Thị Thảo (Lập trình viên - 24A404002)\nNguyễn Hoàng Nam (Tester & Phân tích - 24A404003)'],
        ['Thời gian thực hiện:', 'Học kỳ 1 - Năm học 2026 - 2027']
    ];
    xml += table(['Thông tin', 'Chi tiết thực hiện'], infoTable, [3000, 6200], ['left', 'left']);

    xml += p('HÀ NỘI - NĂM 2026', { align: 'center', bold: true, size: 26, color: '1E293B', noIndent: true, before: 400, after: 100 });
    xml += pageBreak();

    // =========================================================================
    // 2. DANH SÁCH THÀNH VIÊN VÀ BẢNG PHÂN CÔNG ĐÓNG GÓP
    // =========================================================================
    xml += h1('DANH SÁCH THÀNH VIÊN VÀ BẢNG PHÂN CÔNG ĐÓNG GÓP');
    xml += p('Nhóm thực hiện đề tài gồm 03 thành viên. Mọi thành viên đều tích cực tham gia thảo luận, nghiên cứu quy trình nghiệp vụ sàn thương mại điện tử hoa tươi và phối hợp chặt chẽ trong suốt các giai đoạn khảo sát, thiết kế, lập trình, kiểm thử và đóng gói sản phẩm.');

    const memberHeaders = ['STT', 'Họ và tên', 'Mã sinh viên', 'Vai trò chính', 'Nhiệm vụ đảm nhận chi tiết', 'Tỷ lệ đóng góp'];
    const memberRows = [
        [
            '01',
            'Trần Đức Anh',
            '262112001',
            'Trưởng nhóm / Backend & Kiến trúc',
            'Khảo sát mô hình kinh doanh O2O, thiết kế kiến trúc SPA, xây dựng luồng định vị GPS đa tiệm hoa (<80km), tích hợp cổng VietQR Napas247, viết Chương 1, 3, 4 và hoàn thiện báo cáo.',
            '100%'
        ],
        [
            '02',
            'Lê Thị Thảo',
            '262112002',
            'Lập trình viên UI/UX & Frontend',
            'Thiết kế giao diện Shopee-like, lập trình Slideshow nghệ thuật 2.5s, trang PDP chi tiết hoa tươi, thiệp chúc mừng, bộ lọc danh mục và responsive mobile, viết Chương 2, 5 và chụp ảnh mockup.',
            '100%'
        ],
        [
            '03',
            'Nguyễn Hoàng Nam',
            '262112003',
            'Kỹ sư Kiểm thử & Quản trị',
            'Thiết kế ma trận truy vết (RTM), lập 20+ kịch bản kiểm thử (Test Case), kiểm thử luồng phân tách đơn đa tiệm, lập kế hoạch kinh doanh và tiếp thị số, viết Chương 6, Kết luận và Phụ lục.',
            '100%'
        ]
    ];
    xml += table(memberHeaders, memberRows, [600, 1500, 1200, 1600, 3300, 1000]);

    xml += callout('Cam kết trách nhiệm thành viên',
        'Mọi thành viên trong nhóm cam đoan báo cáo dự án là công trình nghiên cứu và thực nghiệm nghiêm túc, mã nguồn được xây dựng trung thực dựa trên nền tảng web tiêu chuẩn, đáp ứng đầy đủ yêu cầu của đề cương môn học.');
    xml += pageBreak();

    // =========================================================================
    // 3. MỤC LỤC BÁO CÁO DỰ ÁN
    // =========================================================================
    xml += h1('MỤC LỤC TỔNG THỂ');
    const tocRows = [
        ['PHẦN MỞ ĐẦU', 'Trang 04'],
        ['1. Lý do chọn đề tài và tính cấp thiết', 'Trang 04'],
        ['2. Mục tiêu nghiên cứu và phát triển', 'Trang 05'],
        ['3. Đối tượng và phạm vi nghiên cứu', 'Trang 06'],
        ['4. Phương pháp thực hiện và cấu trúc báo cáo', 'Trang 06'],
        ['CHƯƠNG 1. TỔNG QUAN ĐỀ TÀI VÀ MÔ HÌNH KINH DOANH', 'Trang 07'],
        ['1.1. Giới thiệu tổng quan sàn TMĐT hoa tươi HIULY', 'Trang 07'],
        ['1.2. Danh mục sản phẩm và gói dịch vụ giá trị gia tăng', 'Trang 08'],
        ['1.3. Loại hình giao dịch (Mô hình lai B2B2C & O2O)', 'Trang 10'],
        ['1.4. Mô hình doanh thu đa kênh (Revenue Model)', 'Trang 11'],
        ['1.5. Khung mô hình kinh doanh Canvas (Business Model Canvas)', 'Trang 13'],
        ['CHƯƠNG 2. NGHIÊN CỨU THỊ TRƯỜNG VÀ KHÁCH HÀNG', 'Trang 16'],
        ['2.1. Bối cảnh thị trường hoa tươi trực tuyến Việt Nam 2026', 'Trang 16'],
        ['2.2. Phân tích đối thủ cạnh tranh trực tiếp và gián tiếp', 'Trang 18'],
        ['2.3. Chân dung khách hàng mục tiêu (Customer Personas)', 'Trang 21'],
        ['2.4. Chiến lược định vị thương hiệu và giá trị cốt lõi', 'Trang 24'],
        ['CHƯƠNG 3. PHÂN TÍCH HỆ THỐNG THƯƠNG MẠI ĐIỆN TỬ', 'Trang 26'],
        ['3.1. Phân tích quy trình nghiệp vụ tổng thể', 'Trang 26'],
        ['3.2. Hệ thống quy tắc nghiệp vụ (Business Rules - BR01 đến BR15)', 'Trang 28'],
        ['3.3. Xác định tác nhân hệ thống (Actors)', 'Trang 32'],
        ['3.4. Mô hình Use Case tổng quát và 4 phân hệ chức năng', 'Trang 33'],
        ['3.5. Đặc tả Use Case chi tiết (UC01 đến UC06 chuẩn mực)', 'Trang 35'],
        ['3.6. Yêu cầu phi chức năng theo mô hình FURPS+', 'Trang 41'],
        ['CHƯƠNG 4. THIẾT KẾ HỆ THỐNG VÀ CƠ SỞ DỮ LIỆU', 'Trang 44'],
        ['4.1. Thiết kế kiến trúc hệ thống 3 tầng (3-Tier Architecture)', 'Trang 44'],
        ['4.2. Biểu đồ triển khai vật lý (Deployment Diagram)', 'Trang 46'],
        ['4.3. Thiết kế Cơ sở dữ liệu quan hệ (12 bảng thực thể)', 'Trang 48'],
        ['4.4. Biểu đồ tuần tự (Sequence Diagram cho các luồng nghiệp vụ chính)', 'Trang 54'],
        ['4.5. Biểu đồ máy trạng thái vòng đời đơn hàng (State Machine Diagram)', 'Trang 58'],
        ['4.6. Biểu đồ lớp phân tích (Class Diagram)', 'Trang 60'],
        ['4.7. Thiết kế RESTful API tiêu chuẩn', 'Trang 62'],
        ['4.8. Thiết kế giao diện người dùng (UI/UX Design)', 'Trang 65'],
        ['4.9. Thiết kế Bảo mật và Tuân thủ pháp lý TMĐT', 'Trang 68'],
        ['CHƯƠNG 5. XÂY DỰNG VÀ KIỂM THỬ HỆ THỐNG', 'Trang 71'],
        ['5.1. Công nghệ sử dụng trong hệ thống', 'Trang 71'],
        ['5.2. Cấu trúc mã nguồn dự án', 'Trang 73'],
        ['5.3. Đối chiếu giao diện thực tế với Mockup thiết kế', 'Trang 75'],
        ['5.4. Ma trận truy vết yêu cầu (Traceability Matrix)', 'Trang 78'],
        ['5.5. Kết quả kiểm thử chức năng và hiệu năng', 'Trang 81'],
        ['CHƯƠNG 6. TRIỂN KHAI VÀ KẾ HOẠCH KINH DOANH', 'Trang 84'],
        ['6.1. Môi trường triển khai thực tế', 'Trang 84'],
        ['6.2. Dự toán chi phí và Doanh thu 3 năm đầu (2026 - 2028)', 'Trang 86'],
        ['6.3. Kế hoạch tiếp thị số đa kênh (Digital Marketing Plan)', 'Trang 89'],
        ['6.4. Số liệu đo lường truy cập và chỉ số vận hành ban đầu', 'Trang 92'],
        ['KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN', 'Trang 94'],
        ['TÀI LIỆU THAM KHẢO VÀ PHỤ LỤC', 'Trang 96'],
        ['Phụ lục A: Đặc tả Use Case mở rộng', 'Trang 98'],
        ['Phụ lục B: Từ điển dữ liệu chi tiết', 'Trang 102'],
        ['Phụ lục C: Toàn bộ 20 Kịch bản kiểm thử (Test Cases Suite)', 'Trang 107']
    ];
    xml += table(['Nội dung đề mục', 'Vị trí trang'], tocRows, [7500, 1700], ['left', 'right']);
    xml += pageBreak();

    // =========================================================================
    // 4. DANH MỤC HÌNH, BẢNG, TỪ VIẾT TẮT
    // =========================================================================
    xml += h1('DANH MỤC HÌNH VẼ, BẢNG BIỂU VÀ TỪ VIẾT TẮT');

    xml += h2('1. Danh mục từ viết tắt');
    const abbrRows = [
        ['TMĐT', 'Thương mại điện tử (E-Commerce)'],
        ['SPA', 'Single Page Application (Ứng dụng web đơn trang)'],
        ['O2O', 'Online to Offline (Mô hình kết nối trực tuyến đến ngoại tuyến)'],
        ['B2B2C', 'Business to Business to Consumer (Mô hình doanh nghiệp - đối tác - người tiêu dùng)'],
        ['GPS', 'Global Positioning System (Hệ thống định vị toàn cầu)'],
        ['VietQR', 'Quy chuẩn mã QR thanh toán liên ngân hàng Việt Nam (Napas247)'],
        ['COD', 'Cash On Delivery (Thanh toán tiền mặt khi nhận hàng)'],
        ['PDP', 'Product Detail Page (Trang chi tiết sản phẩm)'],
        ['BMC', 'Business Model Canvas (Khung mô hình kinh doanh)'],
        ['ERD', 'Entity Relationship Diagram (Sơ đồ quan hệ thực thể)'],
        ['BR', 'Business Rule (Quy tắc nghiệp vụ hệ thống)'],
        ['UC', 'Use Case (Trường hợp sử dụng)'],
        ['TC', 'Test Case (Kịch bản kiểm thử)'],
        ['RTM', 'Requirements Traceability Matrix (Ma trận truy vết yêu cầu)'],
        ['AOV', 'Average Order Value (Giá trị đơn hàng trung bình)']
    ];
    xml += table(['Từ viết tắt', 'Giải thích thuật ngữ'], abbrRows, [2000, 7200]);

    xml += h2('2. Danh mục các bảng biểu');
    const tableList = [
        ['Bảng 1.1', 'Danh mục phân loại hoa tươi nghệ thuật trên sàn HIULY'],
        ['Bảng 1.2', 'Bảng cơ cấu các dòng doanh thu của sàn TMĐT'],
        ['Bảng 1.3', 'Khung mô hình kinh doanh Business Model Canvas 9 thành tố'],
        ['Bảng 2.1', 'Ma trận so sánh tính năng và năng lực cạnh tranh với các đối thủ'],
        ['Bảng 2.2', 'Hồ sơ chân dung khách hàng mục tiêu Persona 1, 2 và 3'],
        ['Bảng 3.1', 'Bảng tổng hợp 15 quy tắc nghiệp vụ hệ thống (BR01 - BR15)'],
        ['Bảng 3.2', 'Bảng ma trận phân quyền tác nhân theo Use Case'],
        ['Bảng 4.1', 'Bảng từ điển dữ liệu 12 bảng thực thể CSDL sàn HIULY'],
        ['Bảng 4.2', 'Danh mục 15 Endpoint RESTful API tiêu chuẩn'],
        ['Bảng 5.1', 'Ma trận truy vết yêu cầu phần mềm (Requirements Traceability Matrix)'],
        ['Bảng 5.2', 'Bảng tổng hợp kết quả kiểm thử chức năng và hiệu năng'],
        ['Bảng 6.1', 'Dự toán chi phí đầu tư hạ tầng và vận hành giai đoạn 2026 - 2028'],
        ['Bảng 6.2', 'Dự báo doanh thu, sản lượng đơn và lợi nhuận ròng 3 năm']
    ];
    xml += table(['Ký hiệu', 'Tên bảng biểu chi tiết'], tableList, [2000, 7200]);

    xml += h2('3. Danh mục các hình vẽ và sơ đồ');
    const figureList = [
        ['Hình 1.1', 'Sơ đồ luồng giá trị mô hình O2O kết nối đa tiệm hoa thủ đô'],
        ['Hình 2.1', 'Bản đồ định vị thương hiệu sàn hoa tươi HIULY'],
        ['Hình 3.1', 'Sơ đồ luồng nghiệp vụ đặt hoa hỏa tốc và tách đơn đa shop'],
        ['Hình 3.2', 'Biểu đồ Use Case tổng quát hệ thống HIULY Flower Marketplace'],
        ['Hình 4.1', 'Kiến trúc logic hệ thống 3 tầng (3-Tier Presentation - Logic - Data)'],
        ['Hình 4.2', 'Biểu đồ triển khai phần cứng và dịch vụ mạng (Deployment Diagram)'],
        ['Hình 4.3', 'Sơ đồ quan hệ thực thể cơ sở dữ liệu (ERD)'],
        ['Hình 4.4', 'Biểu đồ tuần tự luồng thanh toán tự động VietQR Napas247'],
        ['Hình 4.5', 'Biểu đồ máy trạng thái vòng đời xử lý đơn hàng hoa tươi'],
        ['Hình 5.1', 'Ảnh chụp màn hình Trang chủ với Slideshow hoa tươi 2.5s'],
        ['Hình 5.2', 'Ảnh chụp màn hình Trang gian hàng riêng biệt (SPA Storefront)'],
        ['Hình 5.3', 'Ảnh chụp màn hình Trang chi tiết hoa tươi và tùy biến thiệp mừng'],
        ['Hình 5.4', 'Ảnh chụp màn hình Footer thông tin shop, cam kết và đối tác']
    ];
    xml += table(['Ký hiệu', 'Tên hình vẽ / Sơ đồ'], figureList, [2000, 7200]);
    xml += pageBreak();

    // =========================================================================
    // 5. PHẦN MỞ ĐẦU
    // =========================================================================
    xml += h1('PHẦN MỞ ĐẦU');

    xml += h2('1. Lý do chọn đề tài và tính cấp thiết');
    xml += p('Trong kỷ nguyên kinh tế số bùng nổ mạnh mẽ tại Việt Nam, Thương mại điện tử (TMĐT) đã trở thành thói quen mua sắm quen thuộc của đại bộ phận người tiêu dùng thành thị. Tuy nhiên, trong phân khúc ngành hàng hoa tươi nghệ thuật và quà tặng cao cấp, các sàn TMĐT tổng hợp truyền thống (như Shopee, Lazada, Tiki) bộc lộ rất nhiều rào cản và nhược điểm cố hữu:');
    xml += bullet('Đặc tính sản phẩm nhạy cảm: Hoa tươi là mặt hàng sinh học có vòng đời ngắn, cực kỳ dễ héo úa và gãy dập cánh nếu lưu kho tập trung hoặc vận chuyển qua các bưu cục trung chuyển trong 24 - 48 giờ.');
    xml += bullet('Thiếu cơ chế định vị tiệm hoa gần nhất: Khách hàng mua hoa online thường không biết tiệm hoa cắm bó hoa đó cách địa chỉ nhận bao xa, dẫn đến việc hoa giao từ nơi quá xa làm giảm độ tươi và trễ khung giờ quan trọng (sinh nhật, khai trương, lễ kỷ niệm).');
    xml += bullet('Không kiểm soát được hình ảnh thực tế trước khi giao: Nỗi sợ lớn nhất của khách hàng mua hoa trực tuyến là "hình mẫu trên mạng lung linh nhưng hoa thật nhận về héo úa, sai tone màu". Các sàn hiện nay chưa có quy trình buộc thợ cắm hoa chụp ảnh thật gửi khách duyệt trước khi xuất kho.');
    xml += bullet('Thiếu tính năng cá nhân hóa thiệp tặng trang trọng: Thiệp chúc mừng đi kèm bó hoa là linh hồn của món quà tinh thần nhưng thường bị xem nhẹ, không có trường nhập chuyên dụng.');

    xml += p('Xuất phát từ những bất cập thực tế trên, đề tài "Xây dựng sàn thương mại điện tử hoa tươi nghệ thuật đa cửa hàng điều phối theo định vị GPS thời gian thực (HIULY Flower Marketplace)" được lựa chọn nghiên cứu và phát triển. Sàn giải quyết triệt để bài toán chuỗi cung ứng hoa tươi thủ đô bằng cách ứng dụng công nghệ định vị GPS thông minh, thuật toán Haversine đo khoảng cách chính xác, tự động phân phối đơn hàng cho 15+ Tiệm hoa nghệ thuật uy tín đối tác trong bán kính dưới 80km, cam kết giao hỏa tốc 45 phút - 2 giờ và bảo đảm hoa tươi mới cắt cành 100%.');

    xml += h2('2. Mục tiêu nghiên cứu và phát triển');
    xml += h3('2.1. Mục tiêu công nghệ');
    xml += bullet('Xây dựng hoàn chỉnh nền tảng web thương mại điện tử hiện đại theo kiến trúc Single Page Application (SPA), loại bỏ hoàn toàn hiện tượng tải lại trang giật lag, mang lại trải nghiệm mượt mà như ứng dụng di động bản địa.');
    xml += bullet('Tích hợp cơ chế Geolocation API và thuật toán tính khoảng cách địa lý theo tọa độ GPS, tự động lọc và sắp xếp sản phẩm từ các tiệm hoa đối tác gần người nhận nhất.');
    xml += bullet('Xây dựng tính năng trình diễn Slideshow hoa tươi động với chu kỳ 2.5 giây, hiệu ứng chuyển cảnh mượt mà, hỗ trợ cả chuột máy tính và thao tác vuốt chạm trên thiết bị cảm ứng.');
    xml += bullet('Tích hợp cổng thanh toán VietQR tự động theo tiêu chuẩn chuyển khoản Napas247, tự động sinh mã QR gắn kèm mã đơn hàng và số tiền chính xác, giúp khách hàng thanh toán trong 3 giây.');

    xml += h3('2.2. Mục tiêu kinh doanh và xã hội');
    xml += bullet('Tạo lập một hệ sinh thái số bình đẳng, hỗ trợ hơn 15+ Tiệm hoa nghệ thuật vừa và nhỏ tại Hà Nội tiếp cận hàng vạn khách hàng tiềm năng mà không tốn chi phí mặt bằng đắt đỏ.');
    xml += bullet('Tối ưu hóa thời gian giao hoa hỏa tốc xuống chỉ còn 45 phút đến 2 giờ, giảm tỷ lệ dập nát hư hỏng từ mức 18% của ngành xuống dưới 0.5%.');
    xml += bullet('Thiết lập tiêu chuẩn vàng trong trải nghiệm mua hoa online: "100% hoa tươi mới trong ngày - Chụp ảnh thật gửi duyệt trước khi giao - Đổi trả đền bù 100% nếu giao chậm".');

    xml += h2('3. Đối tượng và phạm vi nghiên cứu');
    xml += bullet('Đối tượng nghiên cứu: Quy trình mua sắm, thanh toán, điều phối đơn hàng đa cửa hàng và chuỗi cung ứng giao nhận hoa tươi đô thị.');
    xml += bullet('Khách hàng mục tiêu: Người tiêu dùng cá nhân (dân văn phòng, giới trẻ Gen Z, người bận rộn) và khách hàng doanh nghiệp tại TP. Hà Nội và các vùng lân cận có bán kính dưới 80km.');
    xml += bullet('Phạm vi công nghệ: Ứng dụng web chuẩn HTML5, CSS3 hiện đại, Vanilla JavaScript ES6+, chuẩn kiến trúc SPA, RESTful APIs, VietQR Banking Integration và cơ sở dữ liệu quan hệ.');

    xml += h2('4. Phương pháp thực hiện và cấu trúc báo cáo');
    xml += p('Dự án được triển khai theo quy trình phát triển phần mềm linh hoạt (Agile/Scrum), kết hợp phương pháp phân tích thiết kế hướng đối tượng (OOAD) với ngôn ngữ mô hình hóa thống nhất UML. Báo cáo được cấu trúc chặt chẽ thành 6 chương chính cùng hệ thống phụ lục đầy đủ theo chuẩn học thuật.');
    xml += pageBreak();

    // =========================================================================
    // 6. CHƯƠNG 1. TỔNG QUAN ĐỀ TÀI VÀ MÔ HÌNH KINH DOANH
    // =========================================================================
    xml += h1('CHƯƠNG 1. TỔNG QUAN ĐỀ TÀI VÀ MÔ HÌNH KINH DOANH');

    xml += h2('1.1. Giới thiệu tổng quan sàn TMĐT hoa tươi HIULY');
    xml += p('Sàn Thương mại Điện tử Hoa tươi HIULY (hiuuly.vn) là nền tảng công nghệ số tiên phong tại Việt Nam chuyên biệt hóa trong lĩnh vực hoa tươi nghệ thuật và quà tặng cảm xúc cao cấp. Với thông điệp thương hiệu "Trao Gửi Yêu Thương Qua Những Bó Hoa Nghệ Thuật", HIULY không định vị mình là một tiệm hoa đơn lẻ, mà là một Sàn Marketplace kết nối mạng lưới hơn 15+ Tiệm hoa nghệ thuật uy tín hàng đầu khắp các quận nội thành Hà Nội (Hoàn Kiếm, Cầu Giấy, Đống Đa, Tây Hồ, Hai Bà Trưng, Ba Đình, Nam Từ Liêm, Long Biên, Hà Đông...) và các tỉnh lân cận trong bán kính dưới 80km.');

    xml += callout('Tầm nhìn và Sứ mệnh sàn HIULY',
        'Sứ mệnh của HIULY là tôn vinh bàn tay tài hoa của nghệ nhân cắm hoa Việt Nam, ứng dụng công nghệ định vị GPS để biến việc đặt và trao tặng một bó hoa tươi trở nên chuẩn xác, nhanh chóng trong 45 phút, an tâm tuyệt đối về chất lượng hoa thực tế.');

    xml += h2('1.2. Danh mục sản phẩm và gói dịch vụ giá trị gia tăng');
    xml += p('HIULY cung ứng gần 500 mẫu hoa tươi nghệ thuật độc bản, đặc sắc được giám tuyển 100% hình ảnh thực tế không trùng lặp khắt khe từ 15 đối tác uy tín, phân thành 5 nhóm chủ đạo:');

    const catHeaders = ['Nhóm sản phẩm', 'Đặc trưng nghệ thuật', 'Khoảng giá niêm yết', 'Đối tượng & Dịp sử dụng'];
    const catRows = [
        [
            '🌹 Hoa Sinh Nhật Nghệ Thuật',
            'Tone màu pastel ngọt ngào, kết hợp hoa hồng Juliet, mẫu đơn Hà Lan, baby phun khổng lồ.',
            '350.000₫ – 1.850.000₫',
            'Tặng người yêu, bạn gái, mẹ, đồng nghiệp dịp sinh nhật.'
        ],
        [
            '🌻 Kệ & Giỏ Hoa Khai Trương',
            'Tone màu đỏ - vàng - cam phát tài, sử dụng hướng dương, lan vũ nữ hoàng kim, hồng môn đỏ.',
            '650.000₫ – 3.200.000₫',
            'Chúc mừng khai trương cửa hàng, khánh thành công ty, tân gia.'
        ],
        [
            '❤️ Bó Hoa Tình Yêu & Kỷ Niệm',
            'Tone đỏ nhung quyến rũ, hoa hồng Ecuador nhập khẩu, cúc Tsubaki, gói giấy lụa cao cấp.',
            '450.000₫ – 2.500.000₫',
            'Lễ tình nhân Valentine 14/2, 8/3, 20/10, ngày kỷ niệm ngày cưới.'
        ],
        [
            '🪷 Lan Hồ Điệp Đại Sảnh VIP',
            'Ghép chậu sứ nghệ thuật từ 3 đến 12 cành lan trắng/tím nhập khẩu Đài Loan, độ bền 1 - 2 tháng.',
            '1.200.000₫ – 8.500.000₫',
            'Quà biếu sếp, đối tác ngoại giao, trang trí sảnh tập đoàn dịp Tết.'
        ],
        [
            '🧺 Giỏ Hoa Mây & Hộp Cao Cấp',
            'Cắm phối hoa nhập khẩu trong giỏ mây đan thủ công, hộp mica trong suốt thắt nơ ruy băng.',
            '480.000₫ – 1.650.000₫',
            'Thăm hỏi ốm đau, tri ân thầy cô giáo 20/11, quà tặng tinh tế.'
        ]
    ];
    xml += table(catHeaders, catRows, [2000, 3200, 1800, 2200]);

    xml += h3('1.2.1. Các dịch vụ giá trị gia tăng độc quyền trên sàn HIULY:');
    xml += bullet('Cá nhân hóa phân loại kích thước linh hoạt: Mỗi mẫu hoa cho phép khách lựa chọn 3 phân loại: Bó Tiêu Chuẩn (chuẩn mẫu), Bó Lớn (tăng 30% lượng hoa, +150.000₫) hoặc Bó Khổng Lồ (tăng 70% lượng hoa, +350.000₫).');
    xml += bullet('In thiệp chúc mừng thiết kế riêng miễn phí: Khách hàng nhập lời chúc trực tiếp tại trang PDP, hệ thống tự động chuyển nội dung cho Florist in trang trọng theo mẫu thiệp ton-sur-ton.');
    xml += bullet('Cam kết "Chụp ảnh thật trước khi giao": Florist chụp 3 góc ảnh thực tế của bó hoa gửi khách qua Zalo/Chat. Khách hàng bấm xác nhận hài lòng trên web thì đơn hàng mới xuất kho.');
    xml += bullet('Bảo hiểm hoa tươi 48h: Nếu hoa bị héo úa hoặc không đúng mẫu, sàn bồi thường 100% chi phí hoặc đổi bó hoa mới lập tức.');

    xml += h2('1.3. Loại hình giao dịch (Mô hình lai B2B2C & O2O)');
    xml += p('Sàn HIULY vận hành dựa trên sự kết hợp nhuần nhuyễn giữa hai mô hình thương mại hiện đại:');
    xml += bullet('Mô hình B2B2C (Business to Business to Consumer): Sàn HIULY (B1) đóng vai trò nền tảng công nghệ, cung cấp giải pháp tiếp thị số, định vị khách hàng, hệ thống thanh toán tự động và công cụ quản trị gian hàng cho các Tiệm hoa đối tác (B2). Các tiệm hoa tập trung vào chuyên môn cắm hoa nghệ thuật để phục vụ người tiêu dùng cuối cùng (C).');
    xml += bullet('Mô hình O2O (Online to Offline): Khách hàng tìm kiếm, chọn mẫu hoa, tùy biến lời chúc và thanh toán trực tuyến qua web (Online). Hệ thống điều phối đơn hàng tức thì đến tiệm hoa vật lý gần nhất; tiệm hoa cắm hoa tươi và giao tận tay người nhận tại địa chỉ thực tế chỉ trong 45 phút đến 2 giờ (Offline).');

    xml += h2('1.4. Mô hình doanh thu đa kênh (Revenue Model)');
    xml += p('Khác với các shop hoa truyền thống chỉ phụ thuộc vào biên lợi nhuận bán lẻ, sàn TMĐT HIULY thiết lập 4 nguồn doanh thu bền vững và có khả năng mở rộng cao:');

    const revHeaders = ['Dòng doanh thu', 'Cơ chế thu phí', 'Mức phí dự kiến', 'Tỷ trọng đóng góp'];
    const revRows = [
        [
            '1. Phí hoa hồng sàn (Commission Fee)',
            'Trích % cố định trên giá trị mỗi đơn hàng hoàn tất thành công từ các tiệm hoa đối tác.',
            '8% – 12% / giá trị đơn hàng',
            '65% tổng doanh thu'
        ],
        [
            '2. Gói thuê bao Mall Florist VIP',
            'Phí duy trì gian hàng chứng nhận chính hãng "HIULY Mall", gắn tích xanh uy tín và ưu tiên hiển thị.',
            '500.000₫ – 1.200.000₫ / tiệm / tháng',
            '15% tổng doanh thu'
        ],
        [
            '3. Dịch vụ Quảng cáo vị trí nổi bật',
            'Phí đấu thầu từ khóa tìm kiếm, đặt banner quảng cáo tại Hero Slideshow và Voucher Bar.',
            '200.000₫ – 500.000₫ / lượt chạy chiến dịch',
            '12% tổng doanh thu'
        ],
        [
            '4. Phí phụ thu dịch vụ Giao hỏa tốc',
            'Khoản phụ thu khi khách hàng chọn dịch vụ giao gấp ưu tiên trong 45 phút – 1 giờ.',
            '30.000₫ / đơn hỏa tốc',
            '8% tổng doanh thu'
        ]
    ];
    xml += table(revHeaders, revRows, [2400, 3200, 2000, 1600]);

    xml += h2('1.5. Khung mô hình kinh doanh Canvas (Business Model Canvas - BMC)');
    xml += p('Mô hình kinh doanh của sàn HIULY được chuẩn hóa qua 9 thành tố chiến lược trong bảng Canvas dưới đây:');

    const bmcHeaders = ['Thành tố BMC', 'Nội dung triển khai cụ thể trên sàn HIULY'];
    const bmcRows = [
        [
            '1. Phân khúc khách hàng (Customer Segments)',
            '• Khách hàng cá nhân: Người bận rộn cần tặng hoa gấp; Giới trẻ Gen Z mua hoa sinh nhật, hẹn hò; Người con xa quê đặt hoa tặng cha mẹ dịp lễ.\n• Khách hàng doanh nghiệp: Công ty tổ chức sự kiện, ngân hàng, bất động sản cần đặt hoa khai trương, tri ân đối tác định kỳ.'
        ],
        [
            '2. Đề xuất giá trị (Value Propositions)',
            '• Đối với người mua: Giao hỏa tốc 45p - 2h từ tiệm hoa gần nhất (<80km); 100% xem ảnh chụp thật trước khi ship; Tặng thiệp in trang trọng; Thanh toán VietQR 3 giây.\n• Đối với tiệm hoa đối tác: Tăng trưởng 300% đơn hàng online không cần tốn chi phí mặt bằng; Miễn phí hạ tầng công nghệ và tiếp thị số.'
        ],
        [
            '3. Kênh phân phối (Channels)',
            '• Nền tảng Website SPA đa thiết bị (Desktop, Tablet, Mobile Web).\n• Mạng xã hội tiếp thị (Facebook Fanpage, TikTok Shop, Zalo Official Account).\n• Đội ngũ giao nhận hỏa tốc độc quyền kết hợp đối tác vận chuyển AhaMove/GrabExpress.'
        ],
        [
            '4. Quan hệ khách hàng (Customer Relationships)',
            '• Chăm sóc khách hàng đa kênh 24/7 qua Hotline 1900 6868 và Livechat trực tiếp với thợ cắm hoa.\n• Chương trình thành viên tích điểm đổi voucher giảm giá (HIULYNEW10, FREESHIP50K).\n• Cam kết đổi trả đền bù 100% tạo dựng niềm tin tuyệt đối.'
        ],
        [
            '5. Dòng doanh thu (Revenue Streams)',
            '• Phí hoa hồng 8% - 12% trên giá trị mỗi bó hoa bán ra.\n• Phí dịch vụ đăng ký gian hàng VIP Mall Florist.\n• Phí quảng cáo hiển thị vị trí ưu tiên trên Hero Slideshow và bộ lọc.\n• Phí dịch vụ giao gấp hỏa tốc 1 - 2H (+30.000₫).'
        ],
        [
            '6. Nguồn lực then chốt (Key Resources)',
            '• Nền tảng mã nguồn phần mềm web TMĐT hiện đại, cơ sở dữ liệu định vị GPS.\n• Mạng lưới hơn 15+ Tiệm hoa nghệ thuật liên kết độc quyền.\n• Đội ngũ kỹ thuật vận hành hệ thống và chăm sóc khách hàng chuyên nghiệp.'
        ],
        [
            '7. Hoạt động then chốt (Key Activities)',
            '• Vận hành, bảo trì và nâng cấp nền tảng web, bảo đảm uptime 99.9%.\n• Kiểm duyệt chất lượng hoa và hình ảnh từ các tiệm hoa đối tác.\n• Tiếp thị số (SEO, chạy quảng cáo nhắm mục tiêu địa phương quanh Hà Nội).\n• Điều phối, giám sát tiến độ cắm hoa và giải quyết khiếu nại khách hàng.'
        ],
        [
            '8. Đối tác chính (Key Partnerships)',
            '• 15+ Tiệm hoa nghệ thuật đối tác (Mộc Florist, Fleur De Paris, Bloom Art...).\n• Các nhà vườn hoa uy tín tại Đà Lạt, Mê Linh, Tây Tựu và nhà nhập khẩu hoa Ecuador/Hà Lan.\n• Cổng thanh toán VietQR / Napas247 và các ngân hàng thương mại (MBBank, Vietcombank).\n• Đơn vị vận chuyển hỏa tốc chuyên nghiệp có thùng giữ nhiệt chuyên dụng.'
        ],
        [
            '9. Cơ cấu chi phí (Cost Structure)',
            '• Chi phí máy chủ Cloud VPS, tên miền, chứng chỉ bảo mật SSL và hạ tầng CDN.\n• Chi phí tiếp thị số, chạy quảng cáo Facebook/TikTok và khuyến mãi voucher kích cầu.\n• Chi phí nhân sự kỹ thuật, quản trị viên duyệt đơn và chăm sóc khách hàng 24/7.\n• Chi phí pháp lý, đăng ký website TMĐT với Bộ Công Thương và thuế.'
        ]
    ];
    xml += table(bmcHeaders, bmcRows, [2400, 6800]);
    xml += pageBreak();

    return xml;
}

module.exports = { getIntroSections };

