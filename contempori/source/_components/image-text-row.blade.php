@props([
    'img' => '',
    'overhead' => '',
    'copy' => '',
    'text' => '',
    'reverse' => false,
])

<div class="flex flex-col md:flex-row items-center px-8 mb-8 {{ $reverse ? 'md:flex-row-reverse' : null }}">
    <div class="w-2/3 md:w-1/2 overflow-hidden rounded-2xl">
        <img src="{{ $img }}" alt="{{ $overhead }}" class="m-auto h-full w-full object-cover">
    </div>
    <div class="md:w-1/3 m-auto">
        <h4 class="overhead uppercase">{{ $overhead }}</h4>
        <h4>{{ $copy }}</h4>
        <p>{!! $text !!}</p>
        @isset($linkHref) <a href="{{ $linkHref }}" class="text-salmon underline">{{ $linkLabel }} ›</a> @endif
    </div>
</div>
