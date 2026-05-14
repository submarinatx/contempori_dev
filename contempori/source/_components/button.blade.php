@props([
    'href' => null,
    'type' => null,
    'class' => '',
    'style' => null,
    'block' => false,
    'click' => null,
])

<a
    class="button @isset($type){{ $type }}Button @endif {{ $class }}"
    href="{{ $href }}"
    {{ $attributes }}
>
    {{ $slot }}
</a>
