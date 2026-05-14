@props([
'column' => false,
'color' => '',
'mobile' => false,
])

@php
    $navItems = [
        [ "label" => "Cursos", "link" => "/cursos" ],
        [ "label" => "Nosotros", "link" => "/nosotros" ],
        [ "label" => "Contacto", "link" => "/contacto" ],
    ]
@endphp

<nav class="md:flex items-center">
    <ul class="flex mx-auto {{ $column ? 'flex-col' : null }}">
        @foreach($navItems as $i)
            <a
                @click="open = false"
                href="{{ $i['link'] }}"
            >
                <li
                    class="
                        {{ $color }}
                        {{ $mobile ? 'body_lg text-center border-b-2 md:border-b-0 md:text-left' : null }}
                        py-4 md:py-0 my-0.5 md:my-0 md:mr-8"
                >
                    {{ $i['label'] }}
                </li>
            </a>
        @endforeach
    </ul>
</nav>