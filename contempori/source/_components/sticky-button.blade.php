@props([
'href' => '/'
])

<a
    href="{{ $href }}"
    target="_blank"
    class="fixed flex bottom-0 w-full bg-indigo-500 z-50 text-center text-white py-6 shadow-lg
            md:w-max md:bottom-8 md:left-8 md:rounded-full md:py-4 md:px-8"
>
    <span class="m-auto flex">
{{--        <img class="mr-4 fill-current" src="assets/images/whatsappWhite.svg">--}}
        Envíanos un Whatsapp <span class="ml-4"><img src="/assets/images/whatsappWhite.svg"></span>
    </span>
</a>