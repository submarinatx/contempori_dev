<x-layouts.master
        page-title="{{ $page->title }}"
        page-url="{{ $page->getPath() }}"
        page-description="Cursos de DANZA para la mente, alma y cuerpo. Descubre lo que se vive con nuestra formación."
>
    <x-section>
        <div class="flex flex-col md:flex-row-reverse">
            <div class="w-full h-1/2 mb-10 md:hidden">
                <img class="w-full h-full object-cover" src="{{ $page->image }}">
            </div>
            <div class="bg-white lg:w-5/12 shadow-md border border-gray-200 rounded-2xl flex-grow p-12 mb-20" style="height: fit-content">
                <div class="w-full mb-10">
                    <p class="overhead">{{ $page->area }}</p>
                    <h1 class="course_title">{{ $page->title }}</h1>
                    <p class="body_lg">{{ $page->nivel }}</p>
                </div>
                @foreach($page->precios as $p => $v)
                    <div class="w-full shadow-md">
                        <div class="flex items-center py-2 px-4
                            @if($loop->first) bg-indigo-600 @else bg-gray-400 @endif"
                        >
                            <p class="overhead text-white m-0">Precio por {{ $p }}</p>
                        </div>
                        <div class="flex flex-col bg-white px-8 py-4 mb-8">
                            <p class="course_price @if($loop->first) text-green-400 @else text-gray-500 @endif"
                            >
                                {{ $v['precio'] }} <span class="body_sm uppercase">/ {{ $p }} </span></p>
                            <p class="body_xs">{!! $v['misc'] !!}</p>
                        </div>
                    </div>
                @endforeach
                <a
                    href="https://wa.me/+525566686602?text=Hola! Me interesa inscribirme en el curso de {{ $page->title }}"
                    class="block text-center button greenButton"
                >Quiero inscribirme ›</a>
                <div class="w-full text-center my-12">
                    <a
                        href="https://wa.me/+525566686602?text=Hola! Soy de la Huasteca Potosina y me interesa inscribirme en el curso de {{ $page->title }}"
                        class="caption text-blue-500 underline"
                    >¿Vives en México? Da click aquí</a>
                </div>
                <div class="-mx-12 mt-10 border-t border-gray-500">
                    <div class="w-full border-b border-gray-500 flex justify-center items-center py-4">
                        <p class="font-bold uppercase m-0">Modalidad</p>
                    </div>

                    <div class="flex" x-data="{open: false}">
                        <div class="w-1/2 border-r border-gray-500 cursor-pointer" @click="open = true">
                            <p class="body_sm font-bold text-center my-10 underline">
                                En vivo <sup class="text-green-400 font-bold">?</sup>
                            </p>
                        </div>
                        <div class="w-1/2 border-gray-500 cursor-pointer" @click="open = true">
                            <p class="body_sm font-bold text-center my-10 underline">
                                Seminario web <sup class="text-green-400 font-bold">?</sup>
                            </p>
                        </div>
                        <template x-teleport="main">
                            <div class="fixed flex justify-center lg:items-center md:h-screen inset-0 z-50 bg-blue-900 bg-opacity-25 p-8 pb-32 md:pb-8"
                                 x-show="open">
                                <div
                                        @click.away="open = false"
                                        class="relative flex flex-col rounded-2xl bg-white w-full md:w-4/5 xl:w-1/2 p-8 shadow-xl"
                                >
                                    <span
                                        class="material-icons absolute top-6 right-6 cursor-pointer"
                                        @click="open = false"
                                    >close</span>
                                    <h3 class="course_price">Modalidades de clase</h3>
                                    <div class="flex flex-wrap md:p-8 overflow-y-scroll">
                                        <div class="w-full md:w-1/2 p-8 border-b md:border-b-0 md:border-r">
                                            <p class="subtitle">En vivo</p>
                                            <p>El aprendiz podrá entrar a clases en vivo con el Maestro y seguir el movimiento a la perfección con una consciencia del estudio somático a través de su celular, computadora o tableta. <br><br>Duración de nuestras clases: 45 a 60 minutos <br><br>Plataformas: ZOOM APP, GOOGLE MEET Y KINOVEA. <br><br>Puede ser de forma grupal o individual.</p>
                                        </div>
                                        <div class="w-full md:w-1/2 p-8">
                                            <p class="subtitle">Seminario web</p>
                                            <p>Son videos grabados por nuestros Maestros y enviados a los alumnos, ellos pueden realizar su clase a cualquier hora del día, llevar a cabo sus tareas y enviarlas a sus Maestros, los cuales evaluarán el proceso y darán una retroalimentación para mejorar las cualidades del alumno.<br><br>Las clases pueden ser impartidas en grupo o individuales.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </div>
                </div>
                <div class="-mx-12 border-t border-b border-gray-500">
                    <div class="w-full border-b border-gray-500 flex justify-center items-center py-4">
                        <p class="font-bold uppercase m-0">Idiomas</p>
                    </div>
                    <div class="flex">
                        <div class="w-1/3 border-r border-gray-500">
                            <p class="overhead uppercase font-bold text-center my-6">Español</p>
                        </div>
                        <div class="w-1/3 border-r border-gray-500">
                            <p class="overhead uppercase font-bold text-center my-6">Inglés</p>
                        </div>
                        <div class="w-1/3 border-gray-500">
                            <p class="overhead uppercase font-bold text-center my-6">Francés</p>
                        </div>
                    </div>
                </div>
                <div class="mt-16 mb-12">
                    <h2 class="subtitle">Información bancaria</h2>
                    <p>SCOTIABANK</p>
                    <p>Victor Manuel Domínguez Escoto</p>
                    <p class="mb-12">Tarjeta: 5579 2091 5103 6693</p>
                    <a href="https://www.paypal.me/alexiadominguez307" class="button tall">Paga en PayPal aquí</a>
                </div>
            </div>
            <div class="w-full lg:w-7/12 course_content md:pr-20">
                <div class="hidden md:flex w-full mb-20">
                    <img class="w-full h-full object-cover" src="{{ $page->image }}">
                </div>
                @yield('content')
            </div>
        </div>
    </x-section>
    <x-section>
        <h4 class="w-full text-center">Otros cursos que pueden interesarte</h4>
        <div class="relative w-full flex mt-20">
            <div class="absolute top-1/2 right-0 flex w-16 h-16 rounded-full bg-indigo-200 shadow-md text-2xl border-gray-500">
                <span class="material-icons m-auto text-white">chevron_right</span>
            </div>
            <div class="absolute top-1/2 left-0 flex w-16 h-16 rounded-full bg-indigo-200 shadow-md text-2xl border-gray-500">
                <span class="material-icons m-auto text-white">chevron_left</span>
            </div>
            <div class="flex w-full overflow-scroll">
                <div class="flex scroll-snap-x">
                @php
                    $relatedCourses = $cursos->filter(function ($value) use ($page) {
                        return $value->area == $page->area && $value->title != $page->title;
                    });
                @endphp
                @foreach($relatedCourses->take(3) as $relatedCourse)
                    <div class="w-96 md:w-1/2 lg:w-1/3 p-4">
                        <div class="flex flex-col shadow-md rounded-2xl overflow-hidden">
                            <div class="h-80">
                                <img class="w-full h-full object-cover" src="{{ $relatedCourse->image }}" alt="{{$relatedCourse->title}}"/>
                            </div>
                            <a
                                class="h-60 p-12 text-center bg-gradient-to-b from-white to-blue-100 flex flex-col justify-center items-center"
                                href="{{ $relatedCourse->getUrl() }}"
                            >
                                <h4 class="subtitle mb-8">{{ $relatedCourse->title }}</h4>
                                <span class="button">Ver curso ›</span>
                            </a>
                        </div>
                    </div>
                @endforeach
                </div>
            </div>
        </div>
    </x-section>
</x-layouts.master>
<script>
    console.log(fx)
    function showModal() {
        return {
            open: false
        }
    }
</script>
