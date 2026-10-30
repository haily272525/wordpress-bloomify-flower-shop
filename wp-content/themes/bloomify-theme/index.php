<?php
get_header();
?>

<div class="hero-banner">
    <div class="container" style="display:flex; align-items:center; justify-content:space-between; gap:40px; flex-wrap:wrap;">
        <div style="flex:1; min-width:300px;">
            <span style="background:#ffe4e6; color:#be185d; padding:6px 14px; border-radius:20px; font-weight:700; font-size:13px;">💐 Giao Hoa Tươi Nhanh 2H</span>
            <h1 style="font-size:42px; font-weight:800; color:#881337; margin:15px 0; line-height:1.2;">Trao Gửi Yêu Thương Qua Những Cánh Hoa Tươi 🌸</h1>
            <p style="color:#4c0519; font-size:16px; line-height:1.6; margin-bottom:25px;">Chuyên bó hoa hồng, giỏ hoa khai trương, chậu lan hồ điệp. Miễn phí thiệp chúc mừng & giao hàng đúng giờ hẹn.</p>
            <a href="#shop-now" style="background:#e11d48; color:#fff; padding:12px 28px; border-radius:30px; text-decoration:none; font-weight:700; display:inline-block; box-shadow:0 4px 15px rgba(225,29,72,0.4);">Khám Phá Cửa Hàng ➔</a>
        </div>
        <div style="flex:1; min-width:300px; text-align:center;">
            <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/QAIE7805.WEBP'); ?>" alt="HiuLy Flower Hero" style="max-width:100%; border-radius:20px; box-shadow:0 15px 30px rgba(0,0,0,0.15);">
        </div>
    </div>
</div>

<main class="container" id="shop-now">
    <?php
    // Output Flash Sale Shortcode
    if (shortcode_exists('bloomify_flash_sale')) {
        echo do_shortcode('[bloomify_flash_sale]');
    }

    // Output TikTok Showcase Shortcode
    if (shortcode_exists('bloomify_tiktok_showcase')) {
        echo do_shortcode('[bloomify_tiktok_showcase]');
    }
    ?>

    <div style="margin:40px 0;">
        <h2 style="font-size:28px; font-weight:800; color:#1c1917; text-align:center; margin-bottom:30px;">🌸 BÓ HOA VÀ GIỎ HOA NỔI BẬT</h2>
        <?php
        if (class_exists('WooCommerce')) {
            echo do_shortcode('[products limit="8" columns="4" visibility="featured"]');
        } else {
            echo '<div style="text-align:center; padding:40px; background:#fff; border-radius:12px;">';
            echo '<p>Vui lòng cài đặt và kích hoạt plugin WooCommerce để hiển thị danh sách sản phẩm hoa tươi.</p>';
            echo '</div>';
        }
        ?>
    </div>
</main>

<?php
get_footer();
