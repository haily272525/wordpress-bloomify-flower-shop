<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo('charset'); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
    <div class="container header-inner">
        <a href="<?php echo esc_url(home_url('/')); ?>" class="logo-text">
            <span>🌸</span> HIULY PREMIER
        </a>
        
        <nav class="main-navigation">
            <?php
            if (has_nav_menu('primary')) {
                wp_nav_menu(array(
                    'theme_location' => 'primary',
                    'menu_class'     => 'nav-menu',
                ));
            } else {
                echo '<ul class="nav-menu" style="display:flex; gap:20px; list-style:none; margin:0; padding:0;">';
                echo '<li><a href="' . esc_url(home_url('/')) . '" style="text-decoration:none; color:#334155; font-weight:600;">Trang Chủ</a></li>';
                echo '<li><a href="' . esc_url(home_url('/shop')) . '" style="text-decoration:none; color:#334155; font-weight:600;">Cửa Hàng Hoa</a></li>';
                echo '<li><a href="' . esc_url(home_url('/flash-sale')) . '" style="text-decoration:none; color:#e11d48; font-weight:700;">⚡ Flash Sale</a></li>';
                echo '</ul>';
            }
            ?>
        </nav>

        <div class="header-cart" style="display:flex; align-items:center; gap:15px;">
            <?php if (class_exists('WooCommerce')) : ?>
                <a href="<?php echo esc_url(wc_get_cart_url()); ?>" class="cart-btn" style="background:#fff0f5; padding:8px 16px; border-radius:20px; color:#be185d; text-decoration:none; font-weight:700; display:flex; align-items:center; gap:6px;">
                    🛒 Giỏ Hàng (<?php echo WC()->cart ? WC()->cart->get_cart_contents_count() : 0; ?>)
                </a>
            <?php endif; ?>
        </div>
    </div>
</header>
