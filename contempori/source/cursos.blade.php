@php
    $formacionCursos = $cursos->filter(function ($value) use ($page) {
        return $value->area == 'Formación integral en DANZA';
    });
    $polinesiaCursos = $cursos->filter(function ($value) use ($page) {
        return $value->area == 'Cultura Polinesia';
    });
    $saludCursos = $cursos->filter(function ($value) use ($page) {
        return $value->area == 'Salud y bienestar';
    });
@endphp

<x-layouts.master
        page-title="Cursos"
        page-url="{{ $page->getPath() }}"
        page-description="Cursos de DANZA para la mente, alma y cuerpo. Descubre lo que se vive con nuestra formación."
>
    <x-section
        title="Conoce nuestros cursos"
        text="Conoce las 3 áreas que Contemp'Ori ofrece para ti, disfruta de un momento único y sumérgete en un mundo de posibilidades de movimiento."
    >
        <div class="flex flex-wrap w-full justify-center space-y-4 md:space-y-0 md:space-x-4 border-b border-indigo-300 pb-20">
            <a href="#formacion" class="button">Formación integral en DANZA</a>
            <a href="#polinesia" class="button">Cultura tradicional polinesia</a>
            <a href="#salud" class="button">Salud y bienestar corporal</a>
        </div>
        <div id="formacion" class="flex flex-col flex-wrap w-full mt-20">
            <h3 class="course_price pb-4 border-b border-indigo-400">Formación integral en DANZA</h3>
            <div class="flex flex-wrap w-full">
            @foreach($formacionCursos as $curso)
                <div class="w-full md:w1/3 lg:w-1/4 p-4">
                    <a
                        href="{{ $curso->getUrl() }}"
                        class="rounded-2xl border border-gray-300 p-8 flex flex-col h-full"
                    >
                        <div class="w-full">
                            <img src="{{ $curso->image }}" alt="{{ $curso->title }}" class="w-full h-80 object-cover">
                        </div>
                        <h4 class="subtitle mt-8">{{ $curso->title }}</h4>
                        <p class="body_xs">{{ $curso->area }}</p>
                        <button class="button mt-auto">Ver curso ›</button>
                    </a>
                </div>
            @endforeach
            </div>
        </div>
        <div id="polinesia" class="flex flex-col flex-wrap w-full mt-20">
            <h3 class="course_price pb-4 border-b border-indigo-400">Cultura tradicional polinesia</h3>
            <div class="flex flex-wrap w-full">
            @foreach($polinesiaCursos as $curso)
                <div class="w-full md:w1/3 lg:w-1/4 p-4">
                    <a
                        href="{{ $curso->getUrl() }}"
                        class="rounded-2xl border border-gray-300 p-8 flex flex-col h-full"
                    >
                        <div class="w-full">
                            <img src="{{ $curso->image }}" alt="{{ $curso->title }}" class="w-full h-80 object-cover">
                        </div>
                        <h4 class="subtitle mt-8">{{ $curso->title }}</h4>
                        <p class="body_xs">{{ $curso->area }}</p>
                        <button class="button mt-auto">Ver curso ›</button>
                    </a>
                </div>
            @endforeach
            </div>
        </div>
        <div id="salud" class="flex flex-col flex-wrap w-full mt-20">
            <h3 class="course_price pb-4 border-b border-indigo-400">Salud y bienestar corporal</h3>
            <div class="flex flex-wrap w-full">
            @foreach($saludCursos as $curso)
                <div class="w-full md:w1/3 lg:w-1/4 p-4">
                    <a
                        href="{{ $curso->getUrl() }}"
                        class="rounded-2xl border border-gray-300 p-8 flex flex-col h-full"
                    >
                        <div class="w-full">
                            <img src="{{ $curso->image }}" alt="{{ $curso->title }}" class="w-full h-80 object-cover">
                        </div>
                        <h4 class="subtitle mt-8">{{ $curso->title }}</h4>
                        <p class="body_xs">{{ $curso->area }}</p>
                        <button class="button mt-auto">Ver curso ›</button>
                    </a>
                </div>
            @endforeach
            </div>
        </div>
    </x-section>
</x-layouts.master>


