<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Contemp'Ori | {{ $pageTitle }}</title>
    <link rel="icon" type="image/png" href="/assets/images/ico.png">

    <x-SEO
        page-title="{{ $pageTitle }}"
        page-url="{{ $pageUrl }}"
        page-description="{{ $pageDescription }}"
    ></x-SEO>

    <!-- Styles -->
    <link rel="stylesheet" href="/assets/build/css/main.css" type="text/css" />
    <link rel="stylesheet" href="/assets/build/css/type.css" />
    <link href="https://fonts.googleapis.com/css2?family=Material+Icons" rel="stylesheet" />
    <script src="/assets/build/js/typetura.js" ></script>
    <script defer src="https://unpkg.com/alpinejs@3.x.x/dist/cdn.min.js"></script>
    <script src="/assets/build/js/money.min.js"></script>
    <script src="https://unpkg.com/imask"></script>
    @stack('css')
</head>
<body>
    <x-header app-name="{{ env('APP_NAME') }}"></x-header>
    <main>
    {{ $slot }}
    </main>
    <x-footer></x-footer>
    <x-sticky-button
            href="https://wa.me/+525566686602"
    ></x-sticky-button>

@stack('scripts')
<script>
    const headerHeight = document.getElementById('header').offsetHeight;
    const mainContainer = document.querySelector("main");

    mainContainer.style.paddingTop = headerHeight + "px";
</script>
</body>
</html>
