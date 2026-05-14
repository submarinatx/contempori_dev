<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Contemp'Ori | Academia de DANZA</title>
    <link rel="icon" type="image/png" href="/img/in-ico.png">

    <x-SEO
            page-title="Academia de DANZA"
            page-url="{{ $page->getUrl() }}"
    ></x-SEO>

    <!-- Styles -->
    <link rel="stylesheet" href="/css/main.css" type="text/css" />
    <link rel="stylesheet" href="/css/type.css" />
    <script src="/js/typetura.js" ></script>
    <script defer src="/js/alpine.js"></script>
    <script src="https://unpkg.com/imask"></script>
    @stack('css')
</head>
<body>
<x-header app-name="{{ env('APP_NAME') }}"></x-header>
{{ $slot }}

@stack('scripts')
</body>
</html>
