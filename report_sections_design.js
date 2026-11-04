const { p, h1, h2, h3, h4, bullet, callout, table, pageBreak } = require('./docx_builder_helpers');

function getDesignSections() {
    let xml = '';

    // =========================================================================
    // CHƯƠNG 4. THIẾT KẾ HỆ THỐNG VÀ CƠ SỞ DỮ LIỆU
    // =========================================================================
    xml += h1('CHƯƠNG 4. THIẾT KẾ HỆ THỐNG VÀ CƠ SỞ DỮ LIỆU');

    xml += h2('4.1. Thiết kế kiến trúc hệ thống 3 tầng (3-Tier Architecture)');
    xml += p('Hệ thống sàn TMĐT HIULY được thiết kế theo mô hình kiến trúc 3 tầng chuẩn mực (3-Tier Architecture), kết hợp cơ chế Single Page Application (SPA) nhằm phân tách triệt để giao diện, nghiệp vụ và dữ liệu:');
    xml += bullet('1. Tầng trình diễn (Presentation Layer): Giao diện người dùng web xây dựng trên HTML5 ngữ nghĩa, CSS3 hiện đại (CSS Grid, Flexbox, hiệu ứng chuyển động phần cứng, biến tùy biến `:root`) và Vanilla JavaScript ES6+. Tầng này chịu trách nhiệm hiển thị sản phẩm, tương tác Slideshow 2.5s, tiếp nhận vị trí GPS, nhận diện thao tác vuốt chạm và quản lý trạng thái hiển thị của các view SPA (`#view-home`, `#view-storefront`, `#view-product-detail`, `#cart-drawer`, `#checkout-modal`).');
    xml += bullet('2. Tầng nghiệp vụ (Business Logic Layer): Đảm nhận toàn bộ quy trình xử lý thông minh:');
    xml += bullet('• Bộ điều hướng SPA Router: Kiểm soát lịch sử duyệt web (`history.pushState`), chuyển đổi view không giật lag.', 1);
    xml += bullet('• Thuật toán khoảng cách Haversine: Tiếp nhận tọa độ GPS khách hàng, tính khoảng cách thực tế đến 15 tiệm hoa đối tác và lọc bán kính <80km.', 1);
    xml += bullet('• Động cơ giỏ hàng & Phân tách đơn: Tự động gom nhóm sản phẩm theo `vendorId`, tạo đơn hàng con độc lập cho từng tiệm hoa.', 1);
    xml += bullet('• Động cơ VietQR: Tạo URL mã QR thanh toán động theo cú pháp Napas247.', 1);
    xml += bullet('• Bộ đếm thời gian Slideshow: Vận hành chu kỳ 2.5 giây tự động, hỗ trợ tạm dừng khi hover và vuốt chạm.', 1);
    xml += bullet('3. Tầng dữ liệu (Data Access Layer): Chịu trách nhiệm lưu trữ và truy xuất thông tin 15 tiệm hoa, 36 mẫu hoa, danh mục, lịch sử đơn hàng, giỏ hàng, thông điệp thiệp mừng và đánh giá thực tế.');

    xml += h2('4.2. Biểu đồ triển khai vật lý (Deployment Diagram)');
    xml += p('Mô hình triển khai vật lý của sàn HIULY trên hạ tầng đám mây:');
    xml += bullet('• Khách hàng (Client Tier): Trình duyệt web của người dùng (Chrome, Safari, Edge, Firefox trên Desktop & Mobile). Tương tác qua giao thức bảo mật HTTPS.');
    xml += bullet('• Mạng phân phối nội dung (Edge / CDN Tier): Cloudflare CDN chịu trách nhiệm lưu bộ nhớ đệm (Caching) các tài sản tĩnh (hình ảnh hoa chất lượng cao định dạng WEBP/JPG, video hoa, tệp CSS và JS), tối ưu hóa tốc độ tải trang xuống dưới 1.5s và chống tấn công DDoS.');
    xml += bullet('• Máy chủ ứng dụng (Web & Application Server): Cấu hình Nginx làm Reverse Proxy, Node.js runtime phục vụ xử lý logic nghiệp vụ, SPA routing và tiếp nhận đơn hàng.');
    xml += bullet('• Cổng dịch vụ ngoài (External Services): Dịch vụ VietQR sinh mã QR thanh toán tự động; Trình quản lý Geolocation vệ tinh GPS.');
    xml += bullet('• Máy chủ Cơ sở dữ liệu (Database Server): Hệ quản trị CSDL quan hệ lưu trữ dữ liệu tập trung với cơ chế sao lưu tự động (Auto-backup).');

    xml += h2('4.3. Thiết kế Cơ sở dữ liệu quan hệ (12 bảng thực thể)');
    xml += p('Cơ sở dữ liệu của sàn HIULY được thiết kế đạt chuẩn hóa dạng 3 (3NF) với 12 bảng thực thể liên kết chặt chẽ:');

    const dbSummaryHeaders = ['STT', 'Tên bảng', 'Tên khóa chính (PK)', 'Khóa ngoại (FK)', 'Ý nghĩa thực thể trong hệ thống'];
    const dbSummaryRows = [
        ['01', 'tbl_users', 'user_id', 'role_id', 'Lưu trữ thông tin tài khoản (Khách hàng, Chủ shop, Admin).'],
        ['02', 'tbl_stores', 'store_id', 'user_id', 'Thông tin 15+ Tiệm hoa đối tác (Tọa độ GPS lat/lng, Mall badge).'],
        ['03', 'tbl_categories', 'category_id', 'None', 'Danh mục hoa nghệ thuật (Sinh nhật, Khai trương, Tình yêu...).'],
        ['04', 'tbl_products', 'product_id', 'store_id, cat_id', '36 Mẫu hoa tươi nghệ thuật (Tên, giá gốc, ảnh chính, ý nghĩa).'],
        ['05', 'tbl_product_variants', 'variant_id', 'product_id', 'Phân loại kích thước bó hoa (Tiêu chuẩn 0đ, Lớn +150k, Khổng lồ +350k).'],
        ['06', 'tbl_orders', 'order_id', 'user_id, voucher_id', 'Thông tin đơn hàng cha (Tổng tiền, thông tin người nhận, khung giờ).'],
        ['07', 'tbl_sub_orders', 'sub_order_id', 'order_id, store_id', 'Đơn hàng con sau phân tách gắn với từng tiệm hoa đối tác.'],
        ['08', 'tbl_order_items', 'item_id', 'sub_order_id, product_id', 'Chi tiết từng bó hoa trong đơn, kích thước và lời chúc thiệp mừng.'],
        ['09', 'tbl_order_tracking', 'tracking_id', 'sub_order_id', 'Lịch sử tiến độ cắm hoa (5 trạng thái, ảnh thật do florist chụp).'],
        ['10', 'tbl_payments', 'payment_id', 'order_id', 'Chi tiết thanh toán (VietQR/COD, số tiền, mã memo, thời gian CK).'],
        ['11', 'tbl_vouchers', 'voucher_id', 'None', 'Danh sách mã giảm giá sàn (HIULYNEW10, FREESHIP50K, HOA50K).'],
        ['12', 'tbl_reviews', 'review_id', 'product_id, user_id', 'Đánh giá thực tế từ khách đã mua (Số sao 1-5, bình luận độ tươi).']
    ];
    xml += table(dbSummaryHeaders, dbSummaryRows, [600, 1800, 1500, 1800, 3500]);

    xml += h3('4.3.1. Chi tiết các bảng thực thể trọng tâm');
    xml += p('Dưới đây là cấu trúc chi tiết của 3 bảng nòng cốt trong quy trình vận hành sàn:');

    // tbl_stores
    xml += h4('Cấu trúc bảng tbl_stores (15 Tiệm hoa đối tác):');
    const storeCols = [
        ['Tên trường', 'Kiểu dữ liệu', 'Ràng buộc', 'Mô tả ý nghĩa trường dữ liệu'],
        ['store_id', 'INT(11)', 'PK, AUTO_INCREMENT', 'Mã định danh duy nhất của tiệm hoa.'],
        ['store_name', 'VARCHAR(150)', 'NOT NULL', 'Tên thương hiệu tiệm (vd: Mộc Florist, Fleur De Paris).'],
        ['is_mall', 'TINYINT(1)', 'DEFAULT 1', 'Chứng nhận tiệm chính hãng Mall Florist (1: Có, 0: Không).'],
        ['latitude', 'DECIMAL(10,8)', 'NOT NULL', 'Tọa độ vĩ độ GPS để tính khoảng cách (vd: 21.0285).'],
        ['longitude', 'DECIMAL(11,8)', 'NOT NULL', 'Tọa độ kinh độ GPS để tính khoảng cách (vd: 105.8542).'],
        ['address', 'VARCHAR(255)', 'NOT NULL', 'Địa chỉ mặt bằng vật lý của tiệm hoa tại Hà Nội.'],
        ['phone', 'VARCHAR(20)', 'NOT NULL', 'Số điện thoại liên hệ khẩn cấp của chủ tiệm.'],
        ['rating_avg', 'DECIMAL(2,1)', 'DEFAULT 5.0', 'Điểm đánh giá uy tín trung bình của tiệm (từ 1.0 đến 5.0).']
    ];
    xml += table(['Trường', 'Kiểu', 'Ràng buộc', 'Mô tả'], storeCols, [1600, 1600, 2000, 4000]);

    // tbl_order_items
    xml += h4('Cấu trúc bảng tbl_order_items (Chi tiết bó hoa & Thiệp mừng):');
    const itemCols = [
        ['Tên trường', 'Kiểu dữ liệu', 'Ràng buộc', 'Mô tả ý nghĩa trường dữ liệu'],
        ['item_id', 'INT(11)', 'PK, AUTO_INCREMENT', 'Mã định danh mục sản phẩm trong đơn.'],
        ['sub_order_id', 'INT(11)', 'FK -> tbl_sub_orders', 'Liên kết đơn hàng con của tiệm hoa phụ trách.'],
        ['product_id', 'INT(11)', 'FK -> tbl_products', 'Mã bó hoa được khách hàng lựa chọn.'],
        ['size_variant', 'VARCHAR(50)', 'DEFAULT "standard"', 'Phân loại kích thước: "standard", "large", "giant".'],
        ['quantity', 'INT(11)', 'DEFAULT 1', 'Số lượng bó hoa đặt mua.'],
        ['unit_price', 'DECIMAL(12,2)', 'NOT NULL', 'Đơn giá thực tế sau khi đã cộng phụ phí kích thước size.'],
        ['card_greeting', 'TEXT', 'NULL', 'Nội dung lời chúc thiệp mừng in kèm miễn phí (BR03).']
    ];
    xml += table(['Trường', 'Kiểu', 'Ràng buộc', 'Mô tả'], itemCols, [1600, 1600, 2000, 4000]);

    xml += h2('4.4. Biểu đồ tuần tự (Sequence Diagrams)');
    xml += p('Quy trình tương tác giữa các thành phần phần mềm được thể hiện qua 3 biểu đồ tuần tự trọng yếu:');

    xml += h3('4.4.1. Biểu đồ tuần tự Luồng Đặt hàng và Thanh toán tự động VietQR:');
    xml += bullet('1. Khách hàng: Điền thông tin giao hoa, chọn hình thức "VietQR Napas247" và bấm Xác nhận.');
    xml += bullet('2. Client SPA: Gọi hàm `generateVietQR(totalAmount, memo)` tạo chuỗi mã hóa thanh toán.');
    xml += bullet('3. VietQR API: Phản hồi ảnh mã QR thanh toán động chứa đúng số tiền và cú pháp `HOA{orderId}`.');
    xml += bullet('4. Client SPA: Hiển thị modal thanh toán QR, mở bộ lắng nghe kiểm tra giao dịch.');
    xml += bullet('5. Khách hàng: Mở App ngân hàng, quét QR và chuyển tiền.');
    xml += bullet('6. Ngân hàng / Webhook: Gửi phản hồi thành công; Hệ thống cập nhật trạng thái đơn thành `CHO_XAC_NHAN`.');

    xml += h3('4.4.2. Biểu đồ tuần tự Luồng Phân tách đơn hàng đa tiệm hoa:');
    xml += bullet('1. Client SPA: Duyệt danh sách mặt hàng trong giỏ, nhóm theo `store_id`.');
    xml += bullet('2. Order Splitting Engine: Tạo bản ghi đơn hàng chính `tbl_orders`, sau đó tạo N bản ghi đơn con `tbl_sub_orders` tương ứng N tiệm hoa.');
    xml += bullet('3. Notification Hub: Bắn tín hiệu thông báo độc lập đến từng bảng điều khiển Florist của các tiệm hoa liên quan.');

    xml += h3('4.4.3. Biểu đồ tuần tự Luồng Florist gửi ảnh thật duyệt trước khi giao:');
    xml += bullet('1. Tiệm hoa (Florist): Hoàn thành cắm hoa, chụp ảnh thực tế và bấm "Tải ảnh thật lên hệ thống".');
    xml += bullet('2. Client SPA (Khách): Nhận thông báo "Ảnh hoa thực tế đã sẵn sàng duyệt".');
    xml += bullet('3. Khách hàng: Mở trang theo dõi đơn hàng, phóng to xem ảnh hoa thực tế từ nhiều góc độ.');
    xml += bullet('4. Khách hàng: Bấm "Hài lòng & Xác nhận giao hoa" -> Kích hoạt lệnh điều phối Shipper giao hỏa tốc.');

    xml += h2('4.5. Biểu đồ máy trạng thái vòng đời đơn hàng (State Machine Diagram)');
    xml += p('Mỗi đơn hàng hoa tươi trên sàn trải qua chuỗi 5 trạng thái vận hành nghiêm ngặt:');
    xml += bullet('1. `CHO_XAC_NHAN` (Pending): Đơn hàng đã được tạo, chờ xác nhận thanh toán VietQR thành công hoặc xác nhận đặt COD.');
    xml += bullet('2. `DANG_CHON_HOA_VA_CAM` (Processing): Tiệm hoa đối tác đã nhận đơn, florist đang tuyển hoa tươi cắt cành và cắm theo mẫu.');
    xml += bullet('3. `CHO_DUYET_ANH_THAT` (Photo Approval): Hoa đã cắm xong, ảnh thực tế được gửi lên hệ thống để khách duyệt.');
    xml += bullet('4. `DANG_GIAO_HOA_TOC` (Shipping): Khách đã duyệt ảnh ưng ý, shipper đang vận chuyển trong túi giữ ẩm (45p - 2h).');
    xml += bullet('5. `DA_GIAO_THANH_CONG` (Completed): Hoa đã trao tận tay người nhận nguyên vẹn, mở khóa chức năng đánh giá review.');
    xml += bullet('* Trạng thái rẽ nhánh: `DA_HUY` (Cancelled - nếu khách hủy trước khi cắm) hoặc `HOAN_TIEN` (Refunded - nếu hoa hỏng/trễ giờ theo BR09).');

    xml += h2('4.6. Biểu đồ lớp phân tích (Class Diagram)');
    xml += p('Hệ thống gồm 8 lớp đối tượng thực thể cốt lõi:');
    xml += bullet('• Lớp `Store`: Thuộc tính (`id`, `name`, `isMall`, `lat`, `lng`, `address`, `phone`, `rating`); Phương thức (`getDistance(userLat, userLng)`, `getProducts()`, `getRevenue()`).');
    xml += bullet('• Lớp `Product`: Thuộc tính (`id`, `storeId`, `name`, `category`, `basePrice`, `image`, `description`, `rating`); Phương thức (`calculatePrice(size)`, `getReviews()`).');
    xml += bullet('• Lớp `Order`: Thuộc tính (`id`, `userId`, `totalAmount`, `shippingFee`, `status`, `recipientName`, `phone`, `address`, `timeSlot`); Phương thức (`splitByStore()`, `applyVoucher()`, `cancel()`).');
    xml += bullet('• Lớp `OrderItem`: Thuộc tính (`id`, `productId`, `size`, `quantity`, `price`, `cardGreeting`).');
    xml += bullet('• Lớp `Payment`: Thuộc tính (`id`, `orderId`, `method`, `amount`, `memoCode`, `status`); Phương thức (`generateVietQRUrl()`, `verifyTransaction()`).');

    xml += h2('4.7. Thiết kế RESTful API tiêu chuẩn');
    xml += p('Hệ thống giao tiếp qua 15 RESTful API endpoints chuẩn JSON:');

    const apiHeaders = ['Phương thức', 'Endpoint URI', 'Chức năng nghiệp vụ', 'Tham số đầu vào'];
    const apiRows = [
        ['GET', '/api/v1/stores', 'Lấy danh sách 15 tiệm hoa kèm khoảng cách GPS', 'lat, lng, radius'],
        ['GET', '/api/v1/stores/{id}', 'Lấy thông tin chi tiết và mẫu hoa của 1 tiệm', 'store_id'],
        ['GET', '/api/v1/products', 'Lấy 36 mẫu hoa, lọc theo danh mục, sắp xếp giá/GPS', 'cat, sort, keyword'],
        ['GET', '/api/v1/products/{id}', 'Lấy chi tiết 1 bó hoa, các phân loại size, review', 'product_id'],
        ['POST', '/api/v1/cart/calculate', 'Tính tổng tiền giỏ hàng, phụ phí size, voucher', 'items[], voucher_code'],
        ['POST', '/api/v1/orders/checkout', 'Tạo đơn hàng, tự động phân tách đơn đa shop', 'order_payload (BR05)'],
        ['GET', '/api/v1/orders/{id}/tracking', 'Theo dõi 5 bước tiến độ cắm hoa và ảnh thật', 'order_id'],
        ['POST', '/api/v1/orders/{id}/approve-photo', 'Khách hàng duyệt ảnh hoa thật để cho phép ship', 'order_id, is_approved'],
        ['POST', '/api/v1/payment/vietqr/generate', 'Sinh chuỗi mã VietQR Napas247 động', 'amount, memo_code'],
        ['POST', '/api/v1/reviews/create', 'Đăng đánh giá sao và nhận xét hoa thực tế', 'product_id, stars, content'],
        ['POST', '/api/v1/chat/send', 'Gửi tin nhắn tư vấn tone màu với thợ cắm hoa', 'store_id, message'],
        ['GET', '/api/v1/admin/dashboard/stats', 'Lấy thống kê tổng doanh thu, hoa hồng, đơn hàng', 'time_range'],
        ['POST', '/api/v1/admin/products/manage', 'Thêm, sửa, duyệt mẫu hoa mới của tiệm', 'product_data'],
        ['PUT', '/api/v1/admin/orders/{id}/status', 'Cập nhật trạng thái xử lý đơn hàng', 'new_status'],
        ['GET', '/api/v1/vouchers/claim', 'Lưu voucher giảm giá chào mừng người dùng mới', 'voucher_code']
    ];
    xml += table(apiHeaders, apiRows, [1400, 3200, 2600, 2000]);

    xml += h2('4.8. Thiết kế giao diện người dùng (UI/UX Design)');
    xml += p('Giao diện sàn HIULY được xây dựng dựa trên nguyên lý thiết kế lấy người dùng làm trung tâm (User-Centered Design):');
    xml += bullet('1. Thanh thông báo & Header chuẩn Shopee: Dải Topbar tinh tế hiển thị Kênh Người Bán, hotline hỗ trợ, trạng thái đăng nhập/avatar. Thanh tìm kiếm trung tâm lớn hỗ trợ Live Search tự động.');
    xml += bullet('2. Geo Fast Delivery Bar & Bộ lọc bán kính: Hiển thị vị trí khách hàng, nút định vị GPS tức thời, các nút lọc bán kính "Dưới 5km (Hỏa tốc 45p - 1h)", "Dưới 15km (Nội thành 1 - 2h)", "Dưới 40km", "Dưới 80km" và dòng cam kết độ tươi 100%.');
    xml += bullet('3. Hero Promo Slideshow 2.5s: Vị trí trình diễn 5 mẫu hoa nổi bật nhất sàn. Hiệu ứng crossfade kết hợp zoom nhẹ tinh tế, chu kỳ tự chạy chính xác 2.5 giây, tạm dừng khi rê chuột, có nhãn tên nghệ thuật bán trong suốt, nút bấm glassmorphism và thanh chấm tròn chỉ báo.');
    xml += bullet('4. Voucher Promo Strip: 3 thẻ voucher kích cầu bắt mắt (HIULYNEW10 giảm 10%, FREESHIP50K, HOA50K) với nút "Lưu Mã" 1 chạm.');
    xml += bullet('5. Lưới sản phẩm Đa Tiệm Hoa: Hiển thị 36 bó hoa nghệ thuật kèm logo tiệm, huy hiệu "MALL", khoảng cách km thực tế và nút "Ghé Shop". Tiêu đề mục được làm tinh gọn: "💐 Danh Sách Hoa Tươi Đa Cửa Hàng".');
    xml += bullet('6. Trang Gian Hàng Riêng (SPA Storefront): Thay thế hoàn toàn cửa sổ pop-up chữ X thô sơ bằng trang gian hàng riêng biệt với ảnh bìa tiệm hoa, avatar thợ cắm hoa, số điện thoại, địa chỉ và toàn bộ danh mục hoa độc quyền của riêng tiệm đó.');
    xml += bullet('7. Trang Chi Tiết Sản Phẩm (PDP): Bộ chọn size hoa linh hoạt (Standard, Large, Giant) tự tính giá, hộp nhập thiệp chúc mừng thiết kế riêng, khu vực đánh giá sao và bình luận thực tế.');
    xml += bullet('8. Chân Trang Footer Toàn Diện: Thiết kế màu nền sang trọng Luxury Rosewood (`#181119`), viền hồng rose (`#e11d48`), bao gồm Thanh Cam Kết & Lời Hứa Vàng 5 sao (100% hoa tươi mới, giao 45p - 2h, gửi ảnh thật, đổi trả 100%, tặng thiệp miễn phí); 4 cột nội dung về sàn HIULY, dịch vụ hoa, chính sách sàn, hotline 24/7 và cổng thanh toán.');

    xml += h2('4.9. Thiết kế Bảo mật và Tuân thủ pháp lý TMĐT');
    xml += bullet('Tuân thủ Nghị định 52/2013/NĐ-CP và Nghị định 85/2021/NĐ-CP: Công khai quy chế hoạt động sàn giao dịch TMĐT, cơ chế giải quyết khiếu nại, hợp đồng điện tử hợp tác với 15 tiệm hoa đối tác.');
    xml += bullet('Bảo vệ dữ liệu cá nhân theo Nghị định 13/2023/NĐ-CP: Mã hóa số điện thoại và địa chỉ người nhận quà; cung cấp tính năng "Tặng quà ẩn danh" không để lộ danh tính người tặng.');
    xml += bullet('An toàn thanh toán: Tuyệt đối không lưu trữ thông tin tài khoản ngân hàng của khách; sử dụng mã VietQR tĩnh/động được sinh trực tiếp đảm bảo tính chuẩn xác và không bị can thiệp trung gian (Man-in-the-middle).');
    xml += pageBreak();

    return xml;
}

module.exports = { getDesignSections };

