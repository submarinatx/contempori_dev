<x-layouts.master
    page-title="Formación en DANZA"
    page-url="{{ $page->getPath() }}"
    page-description="Cursos de DANZA para la mente, alma y cuerpo. Descubre lo que se vive con nuestra formación."
>
    <x-heroBanner
        id="home"
        title="DANZA para la mente, alma y cuerpo"
        text="En Contemp'Ori te podrás conectar y disfrutar de la DANZA en un solo CLICK, porque queremos que desarrolles todo tu potencial creativo."
        main-link="/cursos"
        main-cta="Conoce nuestros cursos ›"
        img="/assets/images/home/Home-Banner-Img.png"
        full-height
    ></x-heroBanner>
    <x-section
        id="dirigido"
        title="Contemp'Ori está dirigido a:"
        background-color="gradient-to-b from-white to-indigo-50"
    >
        <div class="w-full flex flex-wrap my-auto">
            <div class="w-full md:w-1/2 lg:w-1/3 my-auto items-center">
                <p class="text-center md:text-right body_lg">
                    Personas que deseen tener su primer acercamiento a la DANZA, cultura, bienestar físico y emocional.
                    <br><br> Bailarines principiantes, intermedios y avanzados, a partir de los 8 años de edad. (no hay límite de edad)
                    <br><br> Bailarines preprofesionales, profesionales y Maestros.
                </p>
            </div>
            <div class="w-full md:w-1/2 p-4 md:mt-20 m-auto">
                <div class="video-frame">
                    <iframe src="https://www.youtube.com/embed/cj79FVWZG_s" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
            </div>
        </div>
        <div class="mt-20">
            <x-button type="green">Conoce nuestros cursos</x-button>
        </div>
    </x-section>
    <x-section
            id="zoom"
            title="¡Disfruta de la DANZA a través de la tecnología!"
            text="Queremos que desarrolles todo tu potencial creativo y disfrutes de la DANZA, incluso a distancia"
    >
        <div class="w-full md:w-2/3">
            <div class="video-frame">
                <iframe src="https://www.youtube.com/embed/rxcd5OEKwLk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div>
        </div>
    </x-section>
    <x-section
        id="enfoques"
        title="Enfoques distintos que abrazan tu objetivo"
        text="Desarrollamos diversas técnicas y adaptamos la mediación tecnológica como herramienta didáctica para la enseñanza de la DANZA."
        background-color="gradient-to-br from-blue-100 to-green-100"
    >
        <x-image-text-row
            img="assets/images/home/formacion-DANZA.jpg"
            copy="Formación integral en DANZA"
            text="Conoce las diversas técnicas que han marcado a la DANZA escénica y teatral desde lo técnico, artístico y filosófico."
            link-href="/cursos"
            link-label="Ver cursos"
        ></x-image-text-row>
        <x-image-text-row
            img="assets/images/home/cultura-polinesia.jpg"
            copy="Cultura tradicional polinesia"
            text="Viaja a través de la tecnología a las islas de los mares del sur en donde podrás encontrar DANZA, música, historia y leyendas que te sumergirán en un viaje divino a un paraíso encantado.
            <br>
            <div class='w-full flex items-center'>
                <div class='w-4/12 p-2'><img src='/assets/images/home/logo-makani.png'></div>
                <div class='w-5/12 p-2'><img src='/assets/images/home/logo-tahiti-nui.png'></div>
                <div class='w-3/12 p-2'><img src='/assets/images/home/logo-tahua.png'></div>
            </div>"
            reverse
            link-href="/cursos"
            link-label="Ver cursos"
        ></x-image-text-row>
        <x-image-text-row
            img="assets/images/home/salud-bienestar.jpg"
            copy="Salud y bienestar corporal"
            text="Enfócate en la conexión del cuerpo con la mente para motivar la consciencia real de los movimientos corporales, buscando equilibrio, balance y salud general."
            link-href="/cursos"
            link-label="Ver cursos"
        ></x-image-text-row>
    </x-section>
</x-layouts.master>

