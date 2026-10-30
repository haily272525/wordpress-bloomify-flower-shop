<?php
/**
 * Plugin Name: HiuLy Multi-Vendor Flower Marketplace
 * Plugin URI: https://hiuly.id.vn
 * Description: Hệ thống Sàn Thương Mại Điện Tử Hoa Tươi Đa Người Bán (Multi-Vendor Marketplace) phong cách Shopee/TikTok Shop: Tách đơn hàng (Order Splitting), Chiết khấu sàn (Commission), Lọc vị trí/Bán kính giao hoa hỏa tốc 1-2h, Ví người bán (Vendor Wallet) & Quản lý tiến độ cắm hoa.
 * Version: 2.0.0
 * Author: HiuLy Flower Marketplace Team
 * Text Domain: hiuly-marketplace
 */

if (!defined('ABSPATH')) {
    exit;
}

class HiuLy_MultiVendor_Flower_Marketplace {

    private static $instance = null;

    public static function get_instance() {
        if (null === self::$instance) {
            self::$instance = new self();
        }
        return self::$instance;
    }

    public function __construct() {
        // Khởi tạo bảng dữ liệu tùy biến (Custom Tables)
        register_activation_hook(__FILE__, array($this, 'create_marketplace_tables'));

        add_action('plugins_loaded', array($this, 'init'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));

        // Phân quyền người dùng (User Roles)
        add_action('init', array($this, 'register_marketplace_roles'));

        // Trạng thái đơn hoa tươi đặc thù
        add_action('init', array($this, 'register_flower_order_statuses'));
        add_filter('wc_order_statuses', array($this, 'add_flower_statuses_to_wc'));

        // Trường tùy biến checkout cho hoa tươi
        add_filter('woocommerce_checkout_fields', array($this, 'add_flower_checkout_fields'));
        add_action('woocommerce_checkout_update_order_meta', array($this, 'save_flower_checkout_fields'));

        // TỰ ĐỘNG TÁCH ĐƠN HÀNG THEO SHOP (SUBORDER SPLITTING ENGINE)
        add_action('woocommerce_checkout_order_processed', array($this, 'split_order_by_vendor'), 10, 3);

        // Đăng ký REST API Endpoints cho Marketplace
        add_action('rest_api_init', array($this, 'register_marketplace_rest_routes'));
    }

    /**
     * 1. TẠO CẤU TRÚC DATABASE BẢNG TÙY BIẾN CHO SÀN HOA TƯƠI
     */
    public function create_marketplace_tables() {
        global $wpdb;
        $charset_collate = $wpdb->get_charset_collate();

        require_once(ABSPATH . 'wp-admin/includes/upgrade.php');

        // Bảng 1: Hồ sơ Tiệm Hoa (Vendors / Florists)
        $sql_vendors = "CREATE TABLE {$wpdb->prefix}hiuly_vendors (
            id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
            user_id bigint(20) unsigned NOT NULL,
            shop_name varchar(255) NOT NULL,
            shop_slug varchar(255) NOT NULL,
            logo_url text DEFAULT '',
            banner_url text DEFAULT '',
            bio text DEFAULT '',
            cccd_number varchar(20) DEFAULT '',
            bank_name varchar(100) DEFAULT '',
            bank_account_no varchar(50) DEFAULT '',
            bank_account_name varchar(150) DEFAULT '',
            address text NOT NULL,
            district varchar(100) DEFAULT 'hoankiem',
            latitude decimal(10,8) NOT NULL DEFAULT '21.0285',
            longitude decimal(11,8) NOT NULL DEFAULT '105.8542',
            service_radius_km decimal(5,2) DEFAULT '80.00',
            rating decimal(3,2) DEFAULT '5.00',
            total_sales int(11) DEFAULT 0,
            chat_response_rate int(11) DEFAULT 98,
            badge_type enum('normal','favorite','mall') DEFAULT 'favorite',
            status enum('pending','active','suspended') DEFAULT 'active',
            commission_rate decimal(5,2) DEFAULT '8.00',
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY shop_slug (shop_slug),
            KEY user_id (user_id)
        ) $charset_collate;";
        dbDelta($sql_vendors);

        // Bảng 2: Ví Tiền & Doanh Thu Người Bán (Vendor Wallets)
        $sql_wallets = "CREATE TABLE {$wpdb->prefix}hiuly_vendor_wallets (
            id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
            vendor_id bigint(20) unsigned NOT NULL,
            balance decimal(15,2) DEFAULT '0.00',
            pending_balance decimal(15,2) DEFAULT '0.00',
            total_withdrawn decimal(15,2) DEFAULT '0.00',
            updated_at datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY vendor_id (vendor_id)
        ) $charset_collate;";
        dbDelta($sql_wallets);

        // Bảng 3: Đơn Hàng Con Phân Tách (Sub-Orders)
        $sql_suborders = "CREATE TABLE {$wpdb->prefix}hiuly_suborders (
            id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
            parent_order_id bigint(20) unsigned NOT NULL,
            suborder_number varchar(50) NOT NULL,
            vendor_id bigint(20) unsigned NOT NULL,
            subtotal decimal(15,2) NOT NULL DEFAULT '0.00',
            shop_discount decimal(15,2) NOT NULL DEFAULT '0.00',
            commission_rate decimal(5,2) NOT NULL DEFAULT '8.00',
            commission_fee decimal(15,2) NOT NULL DEFAULT '0.00',
            vendor_net_earning decimal(15,2) NOT NULL DEFAULT '0.00',
            flower_status varchar(50) DEFAULT 'wc-crafting-flowers',
            delivery_date date DEFAULT NULL,
            delivery_time_slot varchar(50) DEFAULT '',
            card_message text DEFAULT '',
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY parent_order_id (parent_order_id),
            KEY vendor_id (vendor_id)
        ) $charset_collate;";
        dbDelta($sql_suborders);

        // Bảng 4: Yêu Cầu Rút Tiền (Payout Requests)
        $sql_payouts = "CREATE TABLE {$wpdb->prefix}hiuly_payout_requests (
            id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
            vendor_id bigint(20) unsigned NOT NULL,
            amount decimal(15,2) NOT NULL,
            bank_name varchar(100) NOT NULL,
            bank_account_no varchar(50) NOT NULL,
            bank_account_name varchar(150) NOT NULL,
            status enum('pending','approved','completed','rejected') DEFAULT 'pending',
            admin_note text DEFAULT '',
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            KEY vendor_id (vendor_id)
        ) $charset_collate;";
        dbDelta($sql_payouts);

        // Bảng 5: Khiếu nại / Hoàn tiền (Disputes & Refunds)
        $sql_disputes = "CREATE TABLE {$wpdb->prefix}hiuly_disputes (
            id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
            suborder_id bigint(20) unsigned NOT NULL,
            buyer_id bigint(20) unsigned NOT NULL,
            vendor_id bigint(20) unsigned NOT NULL,
            reason varchar(255) NOT NULL,
            evidence_images text DEFAULT '',
            refund_amount decimal(15,2) NOT NULL,
            status enum('open','vendor_processing','admin_mediation','resolved_refund','rejected') DEFAULT 'open',
            created_at datetime DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id)
        ) $charset_collate;";
        dbDelta($sql_disputes);
    }

    /**
     * 2. VAI TRÒ NGƯỜI DÙNG: FLORIST VENDOR
     */
    public function register_marketplace_roles() {
        add_role('florist_vendor', __('Đối Tác Tiệm Hoa (Florist Vendor)', 'hiuly-marketplace'), array(
            'read'                   => true,
            'edit_posts'             => true,
            'delete_posts'           => false,
            'upload_files'           => true,
            'publish_posts'          => false,
            'manage_florist_shop'    => true
        ));

        add_role('flower_vip_customer', __('Khách Hàng VIP Sàn Hoa', 'hiuly-marketplace'), array(
            'read'         => true,
            'edit_posts'   => false,
            'upload_files' => false,
        ));
    }

    /**
     * 3. QUY TRÌNH TRẠNG THÁI CẮM HOA & GIAO HÀNG ĐẶC THÙ
     */
    public function register_flower_order_statuses() {
        register_post_status('wc-crafting-flowers', array(
            'label'                     => '🌸 Tiệm đang cắm hoa',
            'public'                    => true,
            'exclude_from_search'       => false,
            'show_in_admin_all_list'    => true,
            'show_in_admin_status_list' => true,
            'label_count'               => _n_noop('Đang cắm hoa (%s)', 'Đang cắm hoa (%s)')
        ));

        register_post_status('wc-packed-flowers', array(
            'label'                     => '📦 Đã bó xong & đóng gói',
            'public'                    => true,
            'exclude_from_search'       => false,
            'show_in_admin_all_list'    => true,
            'show_in_admin_status_list' => true,
            'label_count'               => _n_noop('Đã đóng gói (%s)', 'Đã đóng gói (%s)')
        ));

        register_post_status('wc-delivering-flowers', array(
            'label'                     => '🛵 Shipper đang giao hỏa tốc',
            'public'                    => true,
            'exclude_from_search'       => false,
            'show_in_admin_all_list'    => true,
            'show_in_admin_status_list' => true,
            'label_count'               => _n_noop('Đang giao hoa (%s)', 'Đang giao hoa (%s)')
        ));
    }

    public function add_flower_statuses_to_wc($order_statuses) {
        $new_statuses = array();
        foreach ($order_statuses as $key => $status) {
            $new_statuses[$key] = $status;
            if ('wc-processing' === $key) {
                $new_statuses['wc-crafting-flowers']   = '🌸 Tiệm đang cắm hoa';
                $new_statuses['wc-packed-flowers']     = '📦 Đã bó xong & đóng gói';
                $new_statuses['wc-delivering-flowers'] = '🛵 Shipper đang giao hỏa tốc';
            }
        }
        return $new_statuses;
    }

    /**
     * 4. TRƯỜNG ĐẶC THÙ CHECKOUT HOA TƯƠI
     */
    public function add_flower_checkout_fields($fields) {
        $fields['billing']['delivery_date'] = array(
            'type'        => 'date',
            'label'       => __('Ngày Hẹn Giao Hoa Tươi', 'hiuly-marketplace'),
            'required'    => true,
            'class'       => array('form-row-first'),
            'priority'    => 25,
        );

        $fields['billing']['delivery_time'] = array(
            'type'        => 'select',
            'label'       => __('Khung Giờ Nhận Hoa', 'hiuly-marketplace'),
            'required'    => true,
            'class'       => array('form-row-last'),
            'options'     => array(
                '08:00 - 10:00' => '08:00 - 10:00 (Sáng sớm)',
                '10:00 - 12:00' => '10:00 - 12:00 (Trưa)',
                '13:30 - 15:30' => '13:30 - 15:30 (Chiều)',
                '16:00 - 18:00' => '16:00 - 18:00 (Cuối ngày)',
                'Giao gấp 1-2H' => '🚀 Giao Hỏa Tốc 1-2H (+30k)'
            ),
            'priority'    => 26,
        );

        $fields['order']['card_message'] = array(
            'type'        => 'textarea',
            'label'       => __('Nội Dung Lời Chúc Thiệp (Tặng Kèm Miễn Phí 💌)', 'hiuly-marketplace'),
            'placeholder' => __('Ví dụ: Chúc mừng sinh nhật em yêu! Luôn rạng rỡ như đóa hồng này nhé... ❤️', 'hiuly-marketplace'),
            'required'    => false,
            'class'       => array('form-row-wide'),
        );

        return $fields;
    }

    public function save_flower_checkout_fields($order_id) {
        if (!empty($_POST['delivery_date'])) {
            update_post_meta($order_id, '_delivery_date', sanitize_text_field($_POST['delivery_date']));
        }
        if (!empty($_POST['delivery_time'])) {
            update_post_meta($order_id, '_delivery_time', sanitize_text_field($_POST['delivery_time']));
        }
        if (!empty($_POST['card_message'])) {
            update_post_meta($order_id, '_card_message', sanitize_textarea_field($_POST['card_message']));
        }
    }

    /**
     * 5. THUẬT TOÁN TỰ ĐỘNG TÁCH ĐƠN HÀNG (SUBORDER SPLITTING ENGINE)
     */
    public function split_order_by_vendor($order_id, $posted_data, $order) {
        global $wpdb;

        // Tránh chạy lặp đệ quy cho đơn con
        if (get_post_meta($order_id, '_is_suborder', true)) {
            return;
        }

        $items = $order->get_items();
        $vendor_items = array();

        // Gom nhóm sản phẩm theo _vendor_id
        foreach ($items as $item_id => $item) {
            $product_id = $item->get_product_id();
            $vendor_id = get_post_meta($product_id, '_vendor_id', true);
            if (!$vendor_id) {
                $vendor_id = 1; // Default Florist ID
            }
            $vendor_items[$vendor_id][] = $item;
        }

        // Nếu giỏ hàng chỉ có sản phẩm của đúng 1 vendor -> Gán trực tiếp, không cần tách
        if (count($vendor_items) === 1) {
            $single_vendor_id = array_key_first($vendor_items);
            update_post_meta($order_id, '_vendor_id', $single_vendor_id);
            $this->record_suborder_entry($order_id, $order_id, $single_vendor_id, $order->get_total());
            return;
        }

        // TÁCH THÀNH CÁC SUBORDER CHO TỪNG TIỆM HOA
        $delivery_date = get_post_meta($order_id, '_delivery_date', true);
        $delivery_time = get_post_meta($order_id, '_delivery_time', true);
        $card_message  = get_post_meta($order_id, '_card_message', true);

        $index = 1;
        foreach ($vendor_items as $v_id => $v_item_list) {
            $suborder = wc_create_order(array(
                'status'        => 'wc-crafting-flowers',
                'customer_id'   => $order->get_customer_id(),
                'parent'        => $order_id,
            ));

            $sub_total = 0;
            foreach ($v_item_list as $orig_item) {
                $product = $orig_item->get_product();
                $qty = $orig_item->get_quantity();
                $suborder->add_product($product, $qty);
                $sub_total += ($product->get_price() * $qty);
            }

            // Copy địa chỉ giao nhận
            $suborder->set_address($order->get_address('billing'), 'billing');
            $suborder->set_address($order->get_address('shipping'), 'shipping');
            $suborder->set_payment_method($order->get_payment_method());
            $suborder->calculate_totals();
            $suborder->save();

            $suborder_id = $suborder->get_id();
            update_post_meta($suborder_id, '_is_suborder', true);
            update_post_meta($suborder_id, '_parent_order_id', $order_id);
            update_post_meta($suborder_id, '_vendor_id', $v_id);
            update_post_meta($suborder_id, '_delivery_date', $delivery_date);
            update_post_meta($suborder_id, '_delivery_time', $delivery_time);
            update_post_meta($suborder_id, '_card_message', $card_message);

            // Ghi nhận vào bảng suborders & tính toán hoa hồng sàn
            $this->record_suborder_entry($order_id, $suborder_id, $v_id, $sub_total);
            $index++;
        }

        // Đánh dấu đơn gốc là đơn mẹ (Master Order)
        update_post_meta($order_id, '_is_master_order', true);
        $order->set_status('wc-processing', 'Đã phân tách thành các đơn con cho từng Tiệm hoa.');
        $order->save();
    }

    /**
     * TÍNH TOÁN CHIẾT KHẤU HOA HỒNG (COMMISSION) VÀ CẬP NHẬT VÍ TIỆM
     */
    private function record_suborder_entry($parent_id, $suborder_id, $vendor_id, $subtotal) {
        global $wpdb;

        // Lấy tỷ lệ hoa hồng riêng của tiệm hoặc mặc định sàn (8%)
        $rate = $wpdb->get_var($wpdb->prepare(
            "SELECT commission_rate FROM {$wpdb->prefix}hiuly_vendors WHERE id = %d",
            $vendor_id
        ));
        $commission_rate = $rate ? floatval($rate) : 8.00;

        $commission_fee = ($subtotal * $commission_rate) / 100;
        $vendor_net = $subtotal - $commission_fee;

        $wpdb->insert("{$wpdb->prefix}hiuly_suborders", array(
            'parent_order_id'    => $parent_id,
            'suborder_number'    => 'HL-SUB-' . $suborder_id,
            'vendor_id'          => $vendor_id,
            'subtotal'           => $subtotal,
            'shop_discount'      => 0,
            'commission_rate'    => $commission_rate,
            'commission_fee'     => $commission_fee,
            'vendor_net_earning' => $vendor_net,
            'flower_status'      => 'wc-crafting-flowers',
            'created_at'         => current_time('mysql')
        ));

        // Cộng vào số dư chờ duyệt (pending_balance) của ví tiệm hoa
        $wpdb->query($wpdb->prepare(
            "INSERT INTO {$wpdb->prefix}hiuly_vendor_wallets (vendor_id, balance, pending_balance, total_withdrawn)
             VALUES (%d, 0, %f, 0)
             ON DUPLICATE KEY UPDATE pending_balance = pending_balance + %f",
            $vendor_id, $vendor_net, $vendor_net
        ));
    }

    /**
     * 6. REST API ROUTES (GEO RADIUS, VENDOR DASHBOARD, ORDER ACTIONS)
     */
    public function register_marketplace_rest_routes() {
        // API 1: Lọc tiệm hoa theo tọa độ & bán kính (Haversine Formula)
        register_rest_route('hiuly/v1', '/florists/nearby', array(
            'methods'  => 'GET',
            'callback' => array($this, 'api_get_nearby_florists'),
            'permission_callback' => '__return_true'
        ));

        // API 2: Lấy dữ liệu Seller Center cho Florist
        register_rest_route('hiuly/v1', '/vendor/dashboard', array(
            'methods'  => 'GET',
            'callback' => array($this, 'api_get_vendor_dashboard'),
            'permission_callback' => '__return_true'
        ));

        // API 3: Cập nhật trạng thái đơn cắm hoa
        register_rest_route('hiuly/v1', '/vendor/order/update-status', array(
            'methods'  => 'POST',
            'callback' => array($this, 'api_update_flower_status'),
            'permission_callback' => '__return_true'
        ));

        // API 4: Yêu cầu rút tiền về ngân hàng
        register_rest_route('hiuly/v1', '/vendor/wallet/withdraw', array(
            'methods'  => 'POST',
            'callback' => array($this, 'api_request_withdrawal'),
            'permission_callback' => '__return_true'
        ));
    }

    /**
     * Thuật toán Haversine tính khoảng cách Km từ vị trí khách tới tiệm hoa
     */
    public function api_get_nearby_florists($request) {
        global $wpdb;
        $lat = floatval($request->get_param('lat') ?: 21.0285);
        $lng = floatval($request->get_param('lng') ?: 105.8542);
        $radius = floatval($request->get_param('radius') ?: 80.0);

        // Công thức Haversine tính khoảng cách theo đường cong Trái Đất (6371 km)
        $query = $wpdb->prepare("
            SELECT id, shop_name, shop_slug, logo_url, banner_url, address, district,
                   latitude, longitude, rating, total_sales, badge_type, chat_response_rate,
                   ( 6371 * acos( cos( radians(%f) ) * cos( radians( latitude ) )
                     * cos( radians( longitude ) - radians(%f) ) + sin( radians(%f) )
                     * sin( radians( latitude ) ) ) ) AS distance_km
            FROM {$wpdb->prefix}hiuly_vendors
            WHERE status = 'active'
            HAVING distance_km <= %f
            ORDER BY distance_km ASC
        ", $lat, $lng, $lat, $radius);

        $results = $wpdb->get_results($query);
        return rest_ensure_response(array('success' => true, 'florists' => $results));
    }

    public function api_get_vendor_dashboard($request) {
        global $wpdb;
        $vendor_id = intval($request->get_param('vendor_id') ?: 1);

        $wallet = $wpdb->get_row($wpdb->prepare(
            "SELECT balance, pending_balance, total_withdrawn FROM {$wpdb->prefix}hiuly_vendor_wallets WHERE vendor_id = %d",
            $vendor_id
        ));

        $suborders = $wpdb->get_results($wpdb->prepare(
            "SELECT * FROM {$wpdb->prefix}hiuly_suborders WHERE vendor_id = %d ORDER BY id DESC LIMIT 20",
            $vendor_id
        ));

        return rest_ensure_response(array(
            'success'   => true,
            'wallet'    => $wallet ?: array('balance' => 0, 'pending_balance' => 0, 'total_withdrawn' => 0),
            'suborders' => $suborders
        ));
    }

    public function api_update_flower_status($request) {
        global $wpdb;
        $suborder_id = intval($request->get_param('suborder_id'));
        $new_status  = sanitize_text_field($request->get_param('status'));

        $wpdb->update(
            "{$wpdb->prefix}hiuly_suborders",
            array('flower_status' => $new_status),
            array('id' => $suborder_id)
        );

        // Khi đơn hoàn thành -> Chuyển tiền từ pending_balance sang balance khả dụng
        if ($new_status === 'wc-completed') {
            $sub = $wpdb->get_row($wpdb->prepare("SELECT * FROM {$wpdb->prefix}hiuly_suborders WHERE id = %d", $suborder_id));
            if ($sub) {
                $wpdb->query($wpdb->prepare("
                    UPDATE {$wpdb->prefix}hiuly_vendor_wallets
                    SET pending_balance = pending_balance - %f, balance = balance + %f
                    WHERE vendor_id = %d
                ", $sub->vendor_net_earning, $sub->vendor_net_earning, $sub->vendor_id));
            }
        }

        return rest_ensure_response(array('success' => true, 'message' => 'Đã cập nhật tiến độ cắm hoa!'));
    }

    public function api_request_withdrawal($request) {
        global $wpdb;
        $vendor_id = intval($request->get_param('vendor_id'));
        $amount    = floatval($request->get_param('amount'));

        $wallet = $wpdb->get_row($wpdb->prepare(
            "SELECT balance FROM {$wpdb->prefix}hiuly_vendor_wallets WHERE vendor_id = %d",
            $vendor_id
        ));

        if (!$wallet || $wallet->balance < $amount) {
            return rest_ensure_response(array('success' => false, 'message' => 'Số dư ví không đủ để rút!'));
        }

        $vendor = $wpdb->get_row($wpdb->prepare("SELECT * FROM {$wpdb->prefix}hiuly_vendors WHERE id = %d", $vendor_id));

        $wpdb->insert("{$wpdb->prefix}hiuly_payout_requests", array(
            'vendor_id'         => $vendor_id,
            'amount'            => $amount,
            'bank_name'         => $vendor->bank_name,
            'bank_account_no'   => $vendor->bank_account_no,
            'bank_account_name' => $vendor->bank_account_name,
            'status'            => 'pending'
        ));

        // Trừ số dư khả dụng
        $wpdb->query($wpdb->prepare("
            UPDATE {$wpdb->prefix}hiuly_vendor_wallets
            SET balance = balance - %f
            WHERE vendor_id = %d
        ", $amount, $vendor_id));

        return rest_ensure_response(array('success' => true, 'message' => 'Lệnh rút tiền đã gửi tới Quản trị sàn thành công!'));
    }

    public function init() {
        // Plugin loaded logic
    }

    public function enqueue_assets() {
        wp_enqueue_style('hiuly-marketplace-css', plugin_dir_url(__FILE__) . 'assets/css/marketplace.css', array(), '2.0.0');
    }
}

HiuLy_MultiVendor_Flower_Marketplace::get_instance();
