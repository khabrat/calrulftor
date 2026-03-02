<?php
/**
 * Plugin Name: Калькулятор калорийности блюд
 * Description: Шорткод [calorie_calculator] для встраивания калькулятора калорий на страницу
 * Version: 1.0.0
 * Author: Calorie Calculator
 */

if (!defined('ABSPATH')) {
    exit;
}

define('CALC_PLUGIN_DIR', plugin_dir_path(__FILE__));
define('CALC_PLUGIN_URL', plugin_dir_url(__FILE__));


function calc_register_shortcode() {
    add_shortcode('calorie_calculator', 'calc_render_shortcode');
}
add_action('init', 'calc_register_shortcode');

function calc_render_shortcode() {
    wp_enqueue_script(
        'calorie-calculator',
        CALC_PLUGIN_URL . 'assets/calculator.js',
        [],
        '1.0.0',
        true
    );
    wp_enqueue_style(
        'calorie-calculator',
        CALC_PLUGIN_URL . 'assets/calculator.css',
        [],
        '1.0.0'
    );

    return '<div id="calorie-calculator-root"></div>';
}

// React mounts automatically when script loads; no extra script needed
