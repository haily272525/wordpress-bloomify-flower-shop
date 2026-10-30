<?php
/**
 * Bloomify Premier Flower Theme Functions
 */

if (!defined('ABSPATH')) {
    exit;
}

function bloomify_theme_setup() {
    // Add default posts and comments RSS feed links to head.
    add_theme_support('automatic-feed-links');

    // Title tag support
    add_theme_support('title-tag');

    // Post Thumbnails
    add_theme_support('post-thumbnails');

    // WooCommerce Support
    add_theme_support('woocommerce');
    add_theme_support('wc-product-gallery-zoom');
    add_theme_support('wc-product-gallery-lightbox');
    add_theme_support('wc-product-gallery-slider');

    // Register Nav Menus
    register_nav_menus(array(
        'primary' => __('Menu Chính (Header)', 'bloomify-theme'),
        'footer'  => __('Menu Chân Trang (Footer)', 'bloomify-theme'),
    ));
}
add_action('after_setup_theme', 'bloomify_theme_setup');

function bloomify_theme_scripts() {
    wp_enqueue_style('google-fonts', 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap', array(), null);
    wp_enqueue_style('bloomify-main-style', get_stylesheet_uri(), array(), '1.0.0');
}
add_action('wp_enqueue_scripts', 'bloomify_theme_scripts');
