@props([
    'id' => '',
    'img' => null,
    'background' => null,
    'title' => '',
    'subTitle' => '',
    'text' => '',
    'scndLink' => "/",
    'mainLink' => "/",
    'scndCta' => null,
    'mainCta' => null,
    'white' => false,
    'overlay' => false,
    'fullHeight' => false,
])

<div
    class="
    flex flex-col md:flex-row relative w-full mb-20
    items-center main-hero-{{ $id }}
    bg-gradient-to-br from-blue-200 to-green-200
    overflow-hidden xl:overflow-visible
{{--    @if($fullHeight == true) md:h-screen @else md:h-full @endif--}}
    "
>
    @if($img)
        <div class="
                relative md:absolute w-full sm:w-1/2
                m-auto mt-0 md:right-0
                inset-y-0 right-0 left-8 md:left-auto xl:pr-40
                z-10"
        >
            <img src="{!! $img !!}" alt="{{ env('APP_NAME') }}" />
        </div>
    @endif
    <div class="container flex flex-col-reverse md:flex-row md:pt-0 ">
        <div class="hidden sm:block my-20 md:w-2/5 md:my-40 z-20">
            <h2 class={{ $white ? 'text-white' : '' }}>{!! $title !!}</h2>
            <p class="my-8 body_lg {{ $white ? 'text-white' : '' }}">{!! $text !!}</p>
            <div class="flex flex-wrap">
                @if($scndCta)
                    <x-button
                        href="{{ $scndLink }}"
                        type="secondary"
                        class="w-full md:w-auto text-center mt-8"
                    >
                        {{ $scndCta }}
                    </x-button>
                @endif
                @if($mainCta)
                    <x-button
                        href="{{ $mainLink }}"
                        class="w-full md:w-auto text-center mt-8"
                        type="green"
                    >
                        {{ $mainCta }}
                    </x-button>
                @endif
            </div>
        </div>

        @if($overlay) <div class="absolute top-0 left-0 right-0 bottom-0 md:bg-green-800 z-10 opacity-60"></div> @endif
    </div>
</div>

<div class="main-hero container">
    <div class="block sm:hidden mb-10 md:w-2/5 md:my-40 z-20 border-b border-indigo-300">
        <h2>{!! $title !!}</h2>
        <p class="my-8 body_lg">{!! $text !!}</p>
        <div class="flex flex-wrap text-green-700">
            @if($scndCta)
                <x-button
                        href="{{ $scndLink }}"
                        type="secondary"
                        class="w-full md:w-auto text-center mt-8"
                >
                    {{ $scndCta }}
                </x-button>
            @endif
            @if($mainCta)
            <x-button
                    href="{{ $mainLink }}"
                    class="w-full md:w-auto text-center mt-8"
                    type="green"
            >
                {{ $mainCta }}
            </x-button>
            @endif
        </div>
    </div>
</div>

@push('css')
    <style>
        .main-hero-{{ $id }} {
            {{--background-image: {!! $background !!};--}}
            background-size: cover;
        }
    </style>
@endpush
