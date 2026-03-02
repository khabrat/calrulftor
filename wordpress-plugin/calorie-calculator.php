<?php
/**
 * Plugin Name: Калькулятор калорийности блюд
 * Description: Шорткод [calorie_calculator] для встраивания калькулятора калорий на страницу
 * Version: 1.0.1
 * Author: Calorie Calculator
 */

if (!defined('ABSPATH')) {
    exit;
}

define('CALC_PLUGIN_DIR', plugin_dir_path(__FILE__));

function calc_register_shortcode() {
    add_shortcode('calorie_calculator', 'calc_render_shortcode');
}
add_action('init', 'calc_register_shortcode');

function calc_render_shortcode() {
    $js_path = 'calculator.js';
    $css_path = 'calculator.css';
    
    $js_url = plugins_url($js_path, __FILE__);
    $css_url = plugins_url($css_path, __FILE__);

    $js_file = plugin_dir_path(__FILE__) . $js_path;
    $css_file = plugin_dir_path(__FILE__) . $css_path;

    $ver = file_exists($js_file) ? filemtime($js_file) : '1.0.1';

    wp_enqueue_script(
        'calorie-calculator',
        $js_url,
        [],
        $ver,
        true
    );
    wp_enqueue_style(
        'calorie-calculator',
        $css_url,
        [],
        $ver
    );

    $debug = '';
    if (current_user_can('administrator')) {
        $debug = "<!-- Calc Debug: \nJS URL: $js_url \nJS File: $js_file \nExists: " . (file_exists($js_file) ? 'Yes' : 'No') . " -->";
    }

    return '<div id="calorie-calculator-root"></div>' . $debug;
}
