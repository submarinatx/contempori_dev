@props([
    'title' => '',
    'img' => '',
    'link' => '/',
    'publisher' => '',
    'publihsherSite' => '',
])

<div class="w-1/2 md:w-1/4 px-1 md:px-2 py-4 course-card">

    <div class="bg-white shadow-lg rounded-2xl p-8 mx-4">
        <div class="flex w-full m-auto rounded-2xl overflow-hidden">
            <img src="{{ $img }}" alt="{{ $title }}" />
        </div>
        <h4 class="mt-8 mb-2">{{ $title  }}</h4>
        <p class="caption mb-1">Editorial: <span>{{ $publisher }}</span></p>
        <p class="caption text-gray-500 mb-1">Duración: <span><nobr>17 semanas</nobr></span></p>
        <p class="caption text-gray-500 mb-12">Modalidad: <span>Híbrido</span></p>
        <x-button
            href="{{ $link }}"
            type="green"
        >
            Inscribirme
        </x-button>
    </div>

</div>

@push('css')
    <style>
        @keyframes courseCardH4 {
            16% {
                font-size: 1.6rem;
            }
            100% {
                font-size: 1.8rem;
            }
        }
        .course-card h4 {
            --tt-key: courseCardH4;
            min-height: 4rem;
        }
    </style>
@endpush
