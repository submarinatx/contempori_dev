@props([])

<div x-data="Header()" class="absolute top-0">
    <div id="header" class="fixed w-full py-6 md:py-8 shadow-md bg-blue-100 bg-opacity-80 z-50">
        <div class="flex container align-middle z-50">
            <a class="logo w-32 text-white" href="/">
                <img src="/assets/images/Logo-ContempOri.png" alt="{{ env('APP_NAME') }}">
            </a>
            <div class="mr-0 ml-auto hidden md:flex">
                <x-nav></x-nav>
            </div>
            <div class="hidden md:flex space-x-4 justify-evenly items-center">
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
            <div
                class="md:hidden mr-0 ml-auto"
            >
                <a
                    @click="open = ! open"
                    href="javascript:void(0)"
                    class="burger_box w-10 h-10 bg-red-500"
                    :class="open ? 'active' : null"
                >
                    <span class="burger_ico bg-navy-800"></span>
                </a>
            </div>
        </div>
    </div>
    <div
        x-show="open"
        x-transition:enter="transition duration-300 transform ease-out"
        x-transition:enter-start="-translate-y-full"
        x-transition:leave="transition duration-200 transform ease-in"
        x-transition:leave-end="translate-y-full"
        class="fixed w-full bg-white top-0 right-0 bottom-0 right-0 z-40 flex align-middle justify-center"
    >
        <div class="m-auto w-2/3">
            <x-nav
                mobile
                column
            ></x-nav>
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
        </div>
    </div>
</div>

<style>
    .burger_ico {
        top: 50%;
        right: 2rem;
        width: 2.5rem;
        height: .2rem;
        position: absolute;
    }
    .burger_ico:before {
        top: -.6rem;
    }
    .burger_ico:after {
        top: .6rem;
    }
    .burger_ico:before,
    .burger_ico:after {
        content: "";
        position: absolute;
        width: 2.5rem;
        height: .2rem;
        background: #2b4678;
        transition: ease 0.5s;
    }
    .burger_box.active .burger_ico {
        height: 0;
    }
    .burger_box.active .burger_ico:after {
        transform: rotate(-45deg) translateY(-0.5rem) translateX(.3rem)
    }
    .burger_box.active .burger_ico:before {
        transform: rotate(45deg) translateY(0.5rem) translateX(.3rem)
    }
</style>


<script>
    function Header() {
        var open = false

        return {
            open,
        }
    }
</script>