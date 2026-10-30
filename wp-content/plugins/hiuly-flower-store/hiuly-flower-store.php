<?php
/**
 * Plugin Name: HiuLy Store - Fresh Flower Extension
 * Plugin URI: https://hiuly.id.vn
 * Description: Plugin bán hoa tươi HiuLy (Shopee Flash Sale, TikTok Reels Showcase, Đơn cắm hoa, Ngày giờ giao).
 * Version: 1.0.0
 * Author: HiuLy Store
 * Text Domain: hiuly-store
 */

if (!defined('ABSPATH')) {
    exit;
}

class Bloomify_Flower_Store {
    
    public function __construct() {
        add_action('plugins_loaded', array($this, 'init'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));
        
        // Custom WooCommerce Order Statuses
        add_action('init', array($this, 'register_custom_order_statuses'));
        add_filter('wc_order_statuses', array($this, 'add_custom_order_statuses_to_wc'));
        
        // Custom Checkout Fields for Fresh Flowers
        add_filter('woocommerce_checkout_fields', array($this, 'add_flower_checkout_fields'));
        add_action('woocommerce_checkout_update_order_meta', array($this, 'save_flower_checkout_fields'));
        add_action('woocommerce_admin_order_data_after_billing_address', array($this, 'display_flower_fields_in_admin_order'));
        
        // Shortcodes
        add_shortcode('bloomify_tiktok_showcase', array($this, 'tiktok_showcase_shortcode'));
        add_shortcode('bloomify_flash_sale', array($this, 'flash_sale_shortcode'));
        add_shortcode('bloomify_auth_form', array($this, 'auth_form_shortcode'));
        
        add_action('init', array($this, 'setup_flower_user_roles'));
    }

    public function setup_flower_user_roles() {
        add_role('flower_vip_customer', __('Khách Hàng VIP Hoa Tươi', 'hiuly-store'), array(
            'read'         => true,
            'edit_posts'   => false,
            'upload_files' => false,
        ));
    }

    public function auth_form_shortcode() {
        if (is_user_logged_in()) {
            $current_user = wp_get_current_user();
            ob_start();
            ?>
            <div class="bloomify-user-welcome" style="background:#fff0f5; padding:20px; border-radius:12px; border:1px solid #ffb6c1;">
                <h3>🌸 Xin chào, <?php echo esc_html($current_user->display_name); ?>!</h3>
                <p><strong>Vai trò:</strong> <?php echo implode(', ', $current_user->roles); ?></p>
                <?php if (current_user_can('manage_options')) : ?>
                    <p style="color:#d63384; font-weight:bold;">⚡ Bạn có quyền Quản Trị Viên (Admin). <a href="<?php echo admin_url(); ?>">Vào Trang WP-Admin ➔</a></p>
                <?php endif; ?>
                <a href="<?php echo wp_logout_url(home_url()); ?>" class="button" style="background:#e11d48; color:#fff;">Đăng Xuất</a>
            </div>
            <?php
            return ob_get_clean();
        } else {
            return wp_login_form(array('echo' => false));
        }
    }

    public function init() {
        if (!class_exists('WooCommerce')) {
            add_action('admin_notices', function() {
                echo '<div class="notice notice-info"><p>🌸 <strong>HiuLy Store:</strong> Plugin hoa tươi đã sẵn sàng!</p></div>';
            });
        }
    }

    public function enqueue_assets() {
        wp_enqueue_style('bloomify-css', plugin_dir_url(__FILE__) . 'assets/css/bloomify-style.css', array(), '1.0.0');
        wp_enqueue_script('bloomify-js', plugin_dir_url(__FILE__) . 'assets/js/bloomify-script.js', array('jquery'), '1.0.0', true);
        
        wp_localize_script('bloomify-js', 'bloomify_params', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('bloomify_nonce')
        ));
    }

    public function register_custom_order_statuses() {
        register_post_status('wc-crafting-flowers', array(
            'label'                     => 'Đang cắm hoa',
            'public'                    => true,
            'exclude_from_search'       => false,
            'show_in_admin_all_list'    => true,
            'show_in_admin_status_list' => true,
            'label_count'               => _n_noop('Đang cắm hoa (%s)', 'Đang cắm hoa (%s)')
        ));

        register_post_status('wc-delivering-flowers', array(
            'label'                     => 'Đang giao hoa (Shipper)',
            'public'                    => true,
            'exclude_from_search'       => false,
            'show_in_admin_all_list'    => true,
            'show_in_admin_status_list' => true,
            'label_count'               => _n_noop('Đang giao hoa (%s)', 'Đang giao hoa (%s)')
        ));
    }

    public function add_custom_order_statuses_to_wc($order_statuses) {
        $new_statuses = array();
        foreach ($order_statuses as $key => $status) {
            $new_statuses[$key] = $status;
            if ('wc-processing' === $key) {
                $new_statuses['wc-crafting-flowers'] = 'Đang cắm hoa 🌸';
                $new_statuses['wc-delivering-flowers'] = 'Đang giao hoa 🛵';
            }
        }
        return $new_statuses;
    }

    public function add_flower_checkout_fields($fields) {
        $fields['billing']['delivery_date'] = array(
            'type'        => 'date',
            'label'       => __('Ngày giao hoa hẹn trước', 'hiuly-store'),
            'placeholder' => __('Chọn ngày giao hoa', 'hiuly-store'),
            'required'    => true,
            'class'       => array('form-row-first'),
            'priority'    => 110,
        );

        $fields['billing']['delivery_time'] = array(
            'type'        => 'select',
            'label'       => __('Khung giờ giao hoa', 'hiuly-store'),
            'options'     => array(
                ''            => '-- Chọn khung giờ --',
                '08:00 - 10:00' => '08:00 - 10:00 (Sáng)',
                '10:00 - 12:00' => '10:00 - 12:00 (Trưa)',
                '13:30 - 15:30' => '13:30 - 15:30 (Chiều)',
                '16:00 - 18:00' => '16:00 - 18:00 (Cuối ngày)',
                'Giao gấp 2h'   => '🚀 Giao hỏa tốc 2H (+30,000đ)'
            ),
            'required'    => true,
            'class'       => array('form-row-last'),
            'priority'    => 120,
        );

        $fields['billing']['card_message'] = array(
            'type'        => 'textarea',
            'label'       => __('Lời chúc thiệp tặng kèm (Miễn Phí 💌)', 'hiuly-store'),
            'placeholder' => __('Ví dụ: Chúc mừng sinh nhật em yêu! Mãi xinh đẹp và hạnh phúc nhé... ❤️', 'hiuly-store'),
            'required'    => false,
            'class'       => array('form-row-wide'),
            'priority'    => 130,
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

    public function display_flower_fields_in_admin_order($order) {
        if (!is_object($order)) return;
        $delivery_date = get_post_meta($order->get_id(), '_delivery_date', true);
        $delivery_time = get_post_meta($order->get_id(), '_delivery_time', true);
        $card_message  = get_post_meta($order->get_id(), '_card_message', true);

        echo '<div style="background:#fff0f5; border:1px solid #ffb6c1; padding:12px; margin-top:15px; border-radius:8px;">';
        echo '<h4 style="color:#d63384; margin-top:0;">🌸 THÔNG TIN CẮM HOA & GIAO HÀNG (HIULY STORE)</h4>';
        echo '<p><strong>Hẹn ngày giao:</strong> ' . esc_html($delivery_date) . ' (' . esc_html($delivery_time) . ')</p>';
        echo '<p><strong>Lời chúc thiệp:</strong> <span style="font-style:italic; color:#854d0e;">"' . esc_html($card_message ? $card_message : 'Không có thiệp') . '"</span></p>';
        echo '</div>';
    }

    public function tiktok_showcase_shortcode($atts) {
        $plugin_url = plugin_dir_url(__FILE__);
        ob_start();
        ?>
        <div class="bloomify-tiktok-container">
            <div class="tiktok-header">
                <span class="tiktok-badge">🔥 TikTok Reels</span>
                <h3>Góc Ngắm Hoa Live & Cắm Hoa Nghệ Thuật - HiuLy</h3>
            </div>
            <div class="tiktok-reels-grid">
                <div class="reel-card">
                    <img src="<?php echo esc_url($plugin_url . 'assets/images/ABRO9238.WEBP'); ?>" alt="Bó Hoa Hồng Baby Phấn Khổng Lồ Sweet Romance">
                    <div class="reel-overlay">
                        <span class="view-count">👁️ 184.5k lượt xem</span>
                        <h4>Bó Hoa Hồng Baby Phấn Khổng Lồ Sweet Romance 🌸</h4>
                        <button class="btn-buy-reel" data-product-id="fl-01">Mua ngay 890,000đ</button>
                    </div>
                </div>
            </div>
        </div>
        <?php
        return ob_get_clean();
    }

    public function flash_sale_shortcode($atts) {
        ob_start();
        ?>
        <div class="bloomify-flash-sale-box">
            <div class="flash-sale-header">
                <div class="flash-title">
                    <span class="flash-icon">⚡</span> FLASH SALE GIỜ VÀNG HIULY
                </div>
                <div class="countdown-timer" id="bloomify-countdown">
                    <span>Kết thúc sau:</span>
                    <strong id="timer-hours">02</strong>:
                    <strong id="timer-minutes">45</strong>:
                    <strong id="timer-seconds">18</strong>
                </div>
            </div>
        </div>
        <?php
        return ob_get_clean();
    }
}

new Bloomify_Flower_Store();
