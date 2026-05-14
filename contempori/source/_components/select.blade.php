@php
    unset($attributes['options']);
    unset($attributes['class']);
    unset($attributes['help']);
@endphp


<div class="flex flex-col my-4 mx-auto md:mb-0 w-full {{ $class ?? ''}}">
    <label
        for="{{ $name }}"
        class="text-left caption text-gray-500"
    >
        {!! $label ?? "Label" !!}
        @isset($help)
            <x-help-tooltip
                :help="$help"
            ></x-help-tooltip>
        @endif
    </label>
    <div class="relative">
        <svg class="w-4 h-4 absolute top-1.5 right-0 m-4 pointer-events-none"
             xmlns="http://www.w3.org/2000/svg" viewBox="0 0 412 232">
            <path d="M206 171.144L42.678 7.822c-9.763-9.763-25.592-9.763-35.355 0-9.763 9.764-9.763 25.592 0 35.355l181 181c4.88 4.882 11.279 7.323 17.677 7.323s12.796-2.441 17.678-7.322l181-181c9.763-9.764 9.763-25.592 0-35.355-9.763-9.763-25.592-9.763-35.355 0L206 171.144z"
                  fill="#648299" fill-rule="nonzero"/>
        </svg>
        <select
            id="{{ $id ?? $name }}"
            name="{{ $name }}"
            {{ $attributes }}
            class="body_sm @error($name) border-pink-600 @enderror"
        >
            <option disabled selected>Selecciona {{ $label }}</option>
            @foreach($options as $option)
            <option value="{{ $option['value'] }}">{{ $option['name'] }}</option>
            @endforeach
        </select>
    </div>

    <div x-show="errors.{{$name}}" x-text="errors.{{$name}}" class="error text-left text-pink-400 pt-1 block"></div>
    @error($name)
        <div class="error text-left text-pink-400 pt-1 block">{{ $message }}</div>
    @enderror
</div>
