const mix = require('laravel-mix');
require('laravel-mix-jigsaw');

mix.disableSuccessNotifications();
mix.setPublicPath('source/assets/build');

mix.jigsaw()
    .js('source/_assets/js/main.js', 'js')
    .js('source/_assets/js/typetura.js', 'js')
    .js('source/_assets/js/alpine.js', 'js')
    .js('source/_assets/js/money.min.js', 'js')
    .css('source/_assets/css/main.css', 'css', [
        require('postcss-import'),
        require('tailwindcss'),
    ])
    .sass('source/_assets/css/type.scss', 'css')
    .options({
        processCssUrls: true,
    })
    .version();
