<?php
/**
 * HiuLy Premier Flower Theme Functions
 */

if (!defined('ABSPATH')) {
    exit;
}

function hiuly_theme_setup() {
    add_theme_support('automatic-feed-links');
    add_theme_support('title-tag');
    add_theme_support('post-thumbnails');
    add_theme_support('woocommerce');

    register_nav_menus(array(
        'primary' => __('Menu Chính (Header)', 'hiuly-theme'),
        'footer'  => __('Menu Chân Trang (Footer)', 'hiuly-theme'),
    ));
}
add_action('after_setup_theme', 'hiuly_theme_setup');

function hiuly_theme_scripts() {
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap', array(), null);
    wp_enqueue_style('hiuly-style', get_stylesheet_uri(), array(), '1.0.0');
    
    // Lucide Icons & Confetti
    wp_enqueue_script('lucide-icons', 'https://unpkg.com/lucide@latest', array(), null, true);
    wp_enqueue_script('confetti-js', 'https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js', array(), null, true);

    // App Logic
    wp_enqueue_script('hiuly-app', get_template_directory_uri() . '/assets/js/app.js', array('jquery'), '1.0.0', true);

    // Inline JS for THEME_URI
    $theme_uri_script = 'const THEME_URI = "' . esc_url(get_template_directory_uri()) . '";';
    wp_add_inline_script('hiuly-app', $theme_uri_script, 'before');
}
add_action('wp_enqueue_scripts', 'hiuly_theme_scripts');
