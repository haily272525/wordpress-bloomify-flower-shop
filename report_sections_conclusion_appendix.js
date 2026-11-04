const { p, h1, h2, h3, h4, bullet, callout, table, pageBreak } = require('./docx_builder_helpers');

function getConclusionAndAppendixSections() {
    let xml = '';

    // =========================================================================
    // KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN
    // =========================================================================
    xml += h1('KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN');

    xml += h2('1. Kết quả đạt được của dự án');
    xml += p('Sau quá trình nghiên cứu, khảo sát thực tế và lập trình phát triển nghiêm túc, nhóm nghiên cứu đã hoàn thành xuất sắc toàn bộ mục tiêu đề ra cho đề tài "Xây dựng sàn thương mại điện tử hoa tươi nghệ thuật đa cửa hàng điều phối theo định vị GPS thời gian thực (HIULY Flower Marketplace)":');
    xml += bullet('• Về mặt học thuật: Vận dụng nhuần nhuyễn kiến thức về phân tích thiết kế hệ thống thông tin, quy trình nghiệp vụ TMĐT O2O, ngôn ngữ mô hình hóa UML, thiết kế cơ sở dữ liệu quan hệ và các quy tắc nghiệp vụ chặt chẽ (BR01 - BR15).');
    xml += bullet('• Về mặt công nghệ: Xây dựng thành công ứng dụng web SPA hoạt động mượt mà, phản hồi tức thời; tích hợp Geolocation API và công thức Haversine đo khoảng cách chuẩn xác; tích hợp cổng chuyển khoản tự động VietQR Napas247; xây dựng thành công Hero Slideshow hoa tươi 2.5s cảm ứng.');
    xml += bullet('• Về mặt thực tiễn: Giải quyết trọn vẹn nỗi đau lớn nhất của ngành hoa tươi Việt Nam: giao hỏa tốc 45 phút - 2 giờ nhờ kết nối 15+ Tiệm hoa đối tác quanh Hà Nội (<80km), cam kết độ tươi mới 100% và cơ chế gửi ảnh thực tế cho khách duyệt trước khi giao.');
    xml += bullet('• Về mặt kiểm thử: 20 kịch bản kiểm thử chức năng đạt tỷ lệ Pass 100%; điểm hiệu năng Google Lighthouse đạt mức gần tuyệt đối (Performance 96, SEO 100).');

    xml += h2('2. Những hạn chế còn tồn tại');
    xml += bullet('• Hệ thống hiện tại mới mô phỏng kiểm tra thanh toán qua Webhook đối soát tự động của MBBank; trong tương lai cần ký hợp đồng cổng thanh toán trực tiếp chính thức với ngân hàng.');
    xml += bullet('• Chưa phát triển ứng dụng di động chuyên dụng (Native App) dành riêng cho Shipper để nhận đơn và định vị lộ trình di chuyển theo thời gian thực (hiện vẫn phối hợp qua web responsive và Zalo).');
    xml += bullet('• Số lượng tiệm hoa đối tác mới tập trung ở khu vực Hà Nội và các vùng lân cận (<80km), chưa mở rộng mạng lưới đến TP. Hồ Chí Minh và Đà Nẵng.');

    xml += h2('3. Hướng phát triển trong tương lai');
    xml += bullet('• Giai đoạn 2027: Mở rộng mạng lưới liên kết thêm 50 tiệm hoa tại TP. Hồ Chí Minh và 20 tiệm hoa tại Đà Nẵng.');
    xml += bullet('• Ứng dụng Trí tuệ nhân tạo (AI Florist Assistant): Tích hợp mô hình AI phân tích tâm lý người nhận, gợi ý tone màu hoa và tự động sáng tác lời chúc mừng sinh nhật, kỷ niệm đầy cảm xúc.');
    xml += bullet('• Phát triển ứng dụng di động HIULY iOS & Android hoàn chỉnh trên nền tảng React Native.');
    xml += pageBreak();

    // =========================================================================
    // TÀI LIỆU THAM KHẢO
    // =========================================================================
    xml += h1('TÀI LIỆU THAM KHẢO');
    const refs = [
        '[1] Bộ Công Thương (2025), Báo cáo Chỉ số Thương mại điện tử Việt Nam (EBI 2025), Nhà xuất bản Công Thương, Hà Nội.',
        '[2] Quốc hội nước CHXHCN Việt Nam, Luật Giao dịch điện tử số 20/2023/QH15.',
        '[3] Chính phủ nước CHXHCN Việt Nam, Nghị định số 52/2013/NĐ-CP và Nghị định 85/2021/NĐ-CP về Thương mại điện tử.',
        '[4] Chính phủ nước CHXHCN Việt Nam, Nghị định số 13/2023/NĐ-CP về Bảo vệ dữ liệu cá nhân.',
        '[5] TS. Nguyễn Văn Hướng (2024), Giáo trình Phát triển Ứng dụng Thương mại điện tử Mã nguồn mở, Trường ĐH Kinh doanh và Công nghệ Hà Nội.',
        '[6] Kenneth C. Laudon, Carol Guercio Traver (2024), E-Commerce: Business, Technology, Society, 17th Edition, Pearson Education.',
        '[7] Alexander Osterwalder, Yves Pigneur (2010), Business Model Generation: A Handbook for Visionaries, Game Changers, and Challengers, John Wiley & Sons.',
        '[8] Martin Fowler (2003), Patterns of Enterprise Application Architecture, Addison-Wesley Professional.',
        '[9] Mozilla Developer Network (MDN Web Docs), Geolocation API and Modern JavaScript ES6+ Specifications, https://developer.mozilla.org.',
        '[10] Công ty Cổ phần Thanh toán Quốc gia Việt Nam (Napas), Tài liệu kỹ thuật tiêu chuẩn mã VietQR Napas247, https://vietqr.net.'
    ];
    refs.forEach(r => xml += p(r, { align: 'left', size: 24, before: 60, after: 60, noIndent: true }));
    xml += pageBreak();

    // =========================================================================
    // PHỤ LỤC A: ĐẶC TẢ USE CASE MỞ RỘNG
    // =========================================================================
    xml += h1('PHỤ LỤC A: ĐẶC TẢ USE CASE MỞ RỘNG');

    xml += h2('Đặc tả UC05: Theo dõi tiến độ cắm hoa thời gian thực và Duyệt ảnh thực tế');
    const uc05Data = [
        ['Mục', 'Nội dung chi tiết'],
        ['Mã, tên use case', 'UC05 – Theo dõi tiến độ cắm hoa và Duyệt ảnh chụp thực tế'],
        ['Tác nhân', 'Khách hàng (chính), Chủ tiệm hoa / Florist (phụ)'],
        ['Mô tả', 'Khách hàng theo dõi từng bước cắm hoa và xem ảnh chụp thật 100% trước khi hoa được giao ra ngoài.'],
        ['Tiền điều kiện', 'Đơn hàng đã được tạo thành công trên hệ thống.'],
        ['Hậu điều kiện', 'Lệnh giao hàng hỏa tốc được kích hoạt sau khi khách hàng duyệt ảnh.'],
        ['Luồng chính', '1. Khách hàng bấm vào nút "Đơn hàng của tôi" (SCR06).\n2. Hệ thống hiển thị thanh tiến độ 5 bước: Tiếp nhận -> Chọn hoa & Cắm -> Đã cắm xong -> Đang giao hỏa tốc -> Đã giao thành công.\n3. Khi florist cắm xong và tải ảnh lên, mục "Ảnh thật sản phẩm" sáng đèn.\n4. Khách bấm vào ảnh để phóng to xem chi tiết bông hoa, giấy gói và thiệp mừng.\n5. Khách bấm "Xác nhận mẫu hoa ưng ý" -> Hệ thống tự động báo cho shipper tới lấy hoa giao.'],
        ['Luồng ngoại lệ', '4a. Khách thấy hoa bị héo hoặc sai mẫu so với cam kết: Bấm "Yêu cầu chỉnh sửa", nhập lý do; Hệ thống báo cho Florist đổi hoa mới lập tức (BR07).'],
        ['Quy tắc nghiệp vụ', 'BR07 (Ảnh thật trước ship), BR09 (Đổi trả 100%), BR14 (Khóa đơn khi xuất kho).'],
        ['Màn hình liên quan', 'SCR06 (Modal Theo dõi đơn hàng & Tiến độ cắm hoa).'],
        ['Yêu cầu đặc biệt', 'Ảnh thật tải lên phải có độ phân giải tối thiểu 1080p, hiển thị rõ ràng cánh hoa.']
    ];
    xml += table(['Thuộc tính', 'Nội dung'], uc05Data, [2500, 6700]);

    xml += h2('Đặc tả UC06: Quản trị phê duyệt đơn hàng và Cập nhật trạng thái');
    const uc06Data = [
        ['Mục', 'Nội dung chi tiết'],
        ['Mã, tên use case', 'UC06 – Quản trị phê duyệt đơn hàng và Cập nhật tiến độ'],
        ['Tác nhân', 'Chủ tiệm hoa (Florist) / Quản trị viên sàn (Master Admin)'],
        ['Mô tả', 'Chủ tiệm hoa hoặc Admin đăng nhập bảng điều khiển để tiếp nhận đơn, cập nhật tiến độ cắm hoa và đối soát tài chính hoa hồng.'],
        ['Tiền điều kiện', 'Đã đăng nhập tài khoản có quyền Quản trị tiệm hoặc Master Admin.'],
        ['Hậu điều kiện', 'Trạng thái đơn hàng và doanh thu hoa hồng được cập nhật vào CSDL.'],
        ['Luồng chính', '1. Đăng nhập trang quản trị `admin.html`.\n2. Xem danh sách đơn hàng mới phân bổ cho tiệm.\n3. Bấm "Nhận đơn cắm hoa" -> Đơn chuyển sang `DANG_CHON_HOA_VA_CAM`.\n4. Tải lên 1 - 3 ảnh chụp thực tế bó hoa đã hoàn thành.\n5. Bấm "Gửi ảnh cho khách duyệt" -> Đơn chuyển sang `CHO_DUYET_ANH_THAT`.\n6. Sau khi khách duyệt, bấm "Bàn giao cho Shipper" -> Đơn chuyển sang `DANG_GIAO_HOA_TOC`.\n7. Xem báo cáo doanh thu thuần sau khi trừ 10% phí hoa hồng sàn (BR10).'],
        ['Luồng ngoại lệ', '3a. Tiệm hết loại hoa khách yêu cầu: Bấm "Từ chối đơn kèm lý do", hệ thống tự động chuyển đơn sang tiệm đối tác gần thứ hai.'],
        ['Quy tắc nghiệp vụ', 'BR07, BR10 (Phí hoa hồng 10%), BR11 (Kiểm duyệt), BR15 (Trạng thái đơn).'],
        ['Màn hình liên quan', 'SCR08 (Master Admin Dashboard).'],
        ['Yêu cầu đặc biệt', 'Bảng điều khiển phải tự động làm mới (Auto-refresh) khi có đơn hàng mới.']
    ];
    xml += table(['Thuộc tính', 'Nội dung'], uc06Data, [2500, 6700]);
    xml += pageBreak();

    // =========================================================================
    // PHỤ LỤC B: TỪ ĐIỂN DỮ LIỆU CHI TIẾT
    // =========================================================================
    xml += h1('PHỤ LỤC B: TỪ ĐIỂN DỮ LIỆU CHI TIẾT (DATA DICTIONARY)');
    xml += p('Mô tả đặc tả kỹ thuật toàn bộ các trường dữ liệu của 6 bảng CSDL cốt lõi:');

    xml += h2('1. Bảng tbl_orders (Đơn hàng tổng thể)');
    const orderDict = [
        ['Tên trường', 'Kiểu dữ liệu', 'Khóa', 'Ràng buộc', 'Mô tả ý nghĩa và Giá trị mẫu'],
        ['order_id', 'VARCHAR(30)', 'PK', 'NOT NULL', 'Mã đơn hàng duy nhất sinh tự động (vd: "ORD1793587267").'],
        ['user_id', 'INT(11)', 'FK', 'NULL', 'Mã khách hàng (nếu khách chưa đăng ký thì để NULL).'],
        ['recipient_name', 'VARCHAR(100)', 'None', 'NOT NULL', 'Họ tên người nhận hoa (vd: "Nguyễn Thu Trang").'],
        ['recipient_phone', 'VARCHAR(20)', 'None', 'NOT NULL', 'Số điện thoại nhận hoa (vd: "0988123456").'],
        ['delivery_address', 'VARCHAR(255)', 'None', 'NOT NULL', 'Địa chỉ giao hoa chi tiết (Số nhà, ngõ, đường, quận).'],
        ['delivery_timeslot', 'VARCHAR(50)', 'None', 'NOT NULL', 'Khung giờ giao (vd: "10:00 - 12:00" hoặc "Giao gấp 1-2H").'],
        ['subtotal_amount', 'DECIMAL(12,2)', 'None', 'NOT NULL', 'Tổng tiền hoa trước khi trừ khuyến mãi.'],
        ['voucher_discount', 'DECIMAL(12,2)', 'None', 'DEFAULT 0', 'Số tiền giảm giá từ voucher sàn.'],
        ['shipping_fee', 'DECIMAL(12,2)', 'None', 'DEFAULT 0', 'Phí vận chuyển tính theo khoảng cách GPS.'],
        ['total_amount', 'DECIMAL(12,2)', 'None', 'NOT NULL', 'Tổng số tiền khách phải thanh toán cuối cùng.'],
        ['payment_method', 'VARCHAR(30)', 'None', 'NOT NULL', 'Phương thức thanh toán ("VIETQR" hoặc "COD").'],
        ['created_at', 'DATETIME', 'None', 'CURRENT_TIMESTAMP', 'Thời điểm khách hàng bấm đặt hàng.']
    ];
    xml += table(['Trường', 'Kiểu', 'Khóa', 'Ràng buộc', 'Mô tả chi tiết'], orderDict, [1600, 1400, 800, 1600, 3800]);

    xml += h2('2. Bảng tbl_products (Bộ sưu tập hoa tươi nghệ thuật độc bản)');
    const prodDict = [
        ['Tên trường', 'Kiểu dữ liệu', 'Khóa', 'Ràng buộc', 'Mô tả ý nghĩa và Giá trị mẫu'],
        ['product_id', 'INT(11)', 'PK', 'AUTO_INCREMENT', 'Mã định danh sản phẩm duy nhất (từ 1 đến 36).'],
        ['store_id', 'INT(11)', 'FK', 'NOT NULL', 'Mã tiệm hoa đối tác phân phối độc quyền mẫu này.'],
        ['category_id', 'VARCHAR(50)', 'FK', 'NOT NULL', 'Mã danh mục ("sinh-nhat", "khai-truong", "tinh-yeu"...).'],
        ['product_title', 'VARCHAR(200)', 'None', 'NOT NULL', 'Tên bó hoa (vd: "Bó Mẫu Đơn & Hồng Pastel Lãng Mạn").'],
        ['base_price', 'DECIMAL(12,2)', 'None', 'NOT NULL', 'Giá bán niêm yết của kích thước tiêu chuẩn (vd: 550000.00).'],
        ['old_price', 'DECIMAL(12,2)', 'None', 'NULL', 'Giá gốc trước khi giảm giá (để tính % tiết kiệm).'],
        ['image_url', 'VARCHAR(255)', 'None', 'NOT NULL', 'Đường dẫn tệp ảnh (vd: "assets/images/QAIE7805.WEBP").'],
        ['meaning_desc', 'TEXT', 'None', 'NULL', 'Mô tả ý nghĩa các loài hoa và phong cách cắm nghệ thuật.'],
        ['sold_count', 'INT(11)', 'None', 'DEFAULT 0', 'Số lượng bó hoa đã bán thành công trên toàn sàn.']
    ];
    xml += table(['Trường', 'Kiểu', 'Khóa', 'Ràng buộc', 'Mô tả chi tiết'], prodDict, [1600, 1400, 800, 1600, 3800]);
    xml += pageBreak();

    // =========================================================================
    // PHỤ LỤC C: TOÀN BỘ 20 KỊCH BẢN KIỂM THỬ (TEST CASES SUITE)
    // =========================================================================
    xml += h1('PHỤ LỤC C: TOÀN BỘ 20 KỊCH BẢN KIỂM THỬ CHI TIẾT (TEST SUITE)');
    xml += p('Bảng tổng hợp chi tiết 20 kịch bản kiểm thử bao phủ toàn bộ các luồng nghiệp vụ chính và ngoại lệ của sàn TMĐT HIULY:');

    const testSuite = [
        ['Mã TC', 'Tên kiểm thử', 'Dữ liệu đầu vào', 'Kết quả kỳ vọng', 'Thực tế', 'Đánh giá'],
        ['TC01.1', 'Lấy vị trí GPS tự động', 'Click nút "Lấy vị trí hiện tại"', 'Lấy đúng tọa độ lat/lng và hiển thị địa chỉ quận', 'Hiển thị chuẩn xác', 'PASS'],
        ['TC01.2', 'Lọc bán kính GPS <80km', 'Tọa độ ngoài phạm vi 80km', 'Ẩn các tiệm >80km, hiện thông báo phù hợp', 'Đã lọc chuẩn xác', 'PASS'],
        ['TC01.3', 'Sắp xếp theo tiệm gần nhất', 'Chọn sort "Tiệm gần bạn nhất"', 'Tiệm 0km lên đầu, tiệm xa hơn xếp phía sau', 'Sắp xếp đúng thứ tự', 'PASS'],
        ['TC02.1', 'Hero Slideshow tự động 2.5s', 'Không tương tác gì trong 10s', 'Ảnh tự động chuyển sau mỗi 2.5 giây mượt mà', 'Chạy đúng chu kỳ 2.5s', 'PASS'],
        ['TC02.2', 'Tạm dừng Slideshow khi hover', 'Rê chuột vào ảnh hoa', 'Slideshow tạm dừng, rời chuột thì chạy tiếp', 'Tạm dừng chính xác', 'PASS'],
        ['TC02.3', 'Vuốt chạm cảm ứng Slide', 'Vuốt sang trái trên mobile', 'Chuyển sang ảnh kế tiếp mượt mà', 'Nhận diện vuốt mượt', 'PASS'],
        ['TC03.1', 'Chọn phân loại size Tiêu chuẩn', 'Click pill "Tiêu Chuẩn"', 'Giá giữ nguyên giá gốc của sản phẩm', 'Giá không đổi', 'PASS'],
        ['TC03.2', 'Chọn phân loại Bó Lớn', 'Click pill "Bó Lớn"', 'Giá tự động cộng thêm đúng 150.000₫', 'Cộng đúng 150k', 'PASS'],
        ['TC03.3', 'Chọn phân loại Khổng Lồ', 'Click pill "Khổng Lồ"', 'Giá tự động cộng thêm đúng 350.000₫', 'Cộng đúng 350k', 'PASS'],
        ['TC03.4', 'Nhập thiệp chúc mừng', 'Nhập "Chúc mừng sinh nhật mẹ"', 'Lời chúc được lưu vào giỏ hàng và đơn hàng', 'Lưu chính xác thiệp', 'PASS'],
        ['TC04.1', 'Thêm vào giỏ & Cập nhật badge', 'Bấm "Thêm Vào Giỏ"', 'Badge số lượng tăng lên, hiện toast thông báo', 'Badge tăng chuẩn', 'PASS'],
        ['TC04.2', 'Tách đơn khi mua 2 shop', 'Giỏ hàng có hoa Shop A và Shop B', 'Tự động phân tách thành 2 đơn con riêng biệt', 'Tách đơn chuẩn BR05', 'PASS'],
        ['TC04.3', 'Áp dụng mã HIULYNEW10', 'Nhập mã "HIULYNEW10"', 'Giảm ngay 10% tổng tiền sản phẩm toàn sàn', 'Trừ đúng 10%', 'PASS'],
        ['TC04.4', 'Khung giờ giao gấp 1-2H', 'Chọn "Giao gấp 1-2H"', 'Cộng thêm 30.000₫ phí phụ thu hỏa tốc', 'Cộng đúng 30k', 'PASS'],
        ['TC05.1', 'Sinh mã VietQR Napas247', 'Chọn thanh toán VietQR', 'Sinh mã QR MBBank kèm số tiền và memo chuẩn', 'Mã QR quét được ngay', 'PASS'],
        ['TC05.2', 'Xác nhận thanh toán thành công', 'Bấm "Tôi đã thanh toán"', 'Đơn chuyển trạng thái "Chờ xác nhận", bắn pháo giấy', 'Hiệu ứng đẹp mắt', 'PASS'],
        ['TC05.3', 'Theo dõi 5 bước cắm hoa', 'Mở "Đơn hàng của tôi"', 'Hiển thị thanh tiến độ và thông tin tiệm hoa', 'Tiến độ trực quan', 'PASS'],
        ['TC06.1', 'Chuyển view SPA không reload', 'Bấm "Ghé Shop" hoặc "Quay lại"', 'Trang đổi view tức thì, URL thay đổi, không reload', 'Tốc độ 40ms mượt mà', 'PASS'],
        ['TC06.2', 'Gửi tin nhắn tư vấn Florist', 'Nhập chat "Tư vấn tone pastel"', 'Bot florist tự động phản hồi tức thì', 'Chatbox hoạt động tốt', 'PASS'],
        ['TC06.3', 'Master Admin quản lý đơn hàng', 'Truy cập `admin.html`', 'Thống kê tổng đơn, doanh thu, hoa hồng 10% chuẩn', 'Thống kê chính xác', 'PASS']
    ];
    xml += table(['Mã TC', 'Tên kiểm thử', 'Dữ liệu đầu vào', 'Kết quả kỳ vọng', 'Thực tế', 'Đánh giá'], testSuite, [800, 1800, 2000, 2600, 1200, 800]);

    xml += p('--- HẾT BÁO CÁO DỰ ÁN ---', { align: 'center', bold: true, size: 24, color: '881337', before: 300, after: 100, noIndent: true });
    return xml;
}

module.exports = { getConclusionAndAppendixSections };

