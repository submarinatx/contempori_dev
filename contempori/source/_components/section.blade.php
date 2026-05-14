@props([
    'id' => null,
    'title' => null,
    'text' => null,
    'textAlign' => 'text-center',
    'textColor' => null,
    'class'=> null,
    'backgroundColor' => null,
    'backgroundImage' => null,
])

<section
    @isset($id) id="{{$id}}" @endif
    @if($backgroundColor !== null)
        class="bg-{{$backgroundColor}}"
    @elseif($backgroundImage)
        class="section-{{$id}}"
        @push('css')
            <style>
                .section-{{$id}} {
                    background-image: url("assets/images/{{$backgroundImage}}");
                }
            </style>
        @endpush
    @endif
>
    <div class="container py-24 {{ $class }}">
        @isset($title)
            <h3 class="m-auto mb-4 md:w-1/2 {{ $textColor." ".$textAlign }}">{!! $title !!}</h3>
            <p class="body_lg m-auto mt-8 mb-16 md:w-2/3 lg:w-1/2 {{ $textColor." ".$textAlign }}">{!! $text !!}</p>
        @endif
        <div class="flex flex-wrap justify-around"
             {{ $attributes['x-data'] ? "x-data=" . $attributes['x-data'] : null }}
        >
            {{ $slot }}
        </div>
    </div>
</section>
