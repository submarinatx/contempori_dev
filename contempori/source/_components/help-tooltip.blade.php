<span
    class="ml-4 text-blue-500 group text-cyan-700 cursor-pointer relative w-auto"
    x-data="{show: false}"
>
    <a @click="show = ! show">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    </a>
    <span
        class="absolute bg-white rounded shadow-xl bottom-12 border
               w-96 -left-20 sm:w-72 md:w-96 flex justify-center items-center"
        style={"width:200px"}
        x-show="show"
        @click.away="show = ! show"
    >
        {!! $help !!}
    </span>
</span>
