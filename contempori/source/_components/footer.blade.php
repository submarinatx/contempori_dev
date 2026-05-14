<footer id="footer" class="w-full pt-24">
    <div class="container flex flex-col md:flex-row justify-between mb-16">
        <div class="w-full md:w-auto my-20">
            <p class="text-center md:text-left subtitle">Síguenos en redes sociales</p>
            <div class="flex w-full justify-evenly items-center">
                <a href="https://www.facebook.com/Contempori.AlexiaDominguez/" target="_blank" class="w-12 h-12">
                    <img src="/assets/images/ico-facebook.svg" alt="facebook" class="w-full h-full">
                </a>
                <a href="https://www.instagram.com/contempori_" target="_blank" class="w-12 h-12">
                    <img src="/assets/images/ico-instagram.svg" alt="instagram" class="w-full h-full">
                </a>
                <a href="https://vm.tiktok.com/ZMNRfMBc4/" target="_blank" class="w-12 h-12">
                    <img src="/assets/images/ico-tiktok.svg" alt="tik tok" class="w-full h-full">
                </a>
            </div>
            <x-button
                    href="https://wa.me/+525566686602"
                    target="_blank"
                    class="flex justify-center mt-8"
            >
                Envíanos un Whatsapp <span class="ml-8"><img src="/assets/images/whatsappWhite.svg"></span>
            </x-button>
        </div>
        <div class="w-full md:w-1/3 mt-10 border-t border-b md:border-0 text-center pt-20 pb-40 md:p-0">
            <p class="mb-20">Si deseas contribuir a proyectos artísticos y culturales da click en el siguiente enlace:</p>
            <a href="https://www.paypal.me/alexiadominguez307" class="button tall">¡Sí, quiero contribuir!</a>
        </div>
        <div class="my-auto">
            <x-nav
                mobile
                column
            ></x-nav>
        </div>
    </div>
    <div class="py-4 mt-4 text-center text-white bg-blue-400">
        ©{{ date('Y') }} :: Contemp'Ori DANZA
    </div>
</footer>