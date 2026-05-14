@php
    unset($attributes['label']);
    unset($attributes['class']);
    unset($attributes['help']);
@endphp

<div class="flex flex-col my-4 mx-auto md:mb-0 w-full {{ $class ?? '' }}">
    <label
        for="{{ $name }}"
        class="caption ml-0 mr-auto text-gray-500 flex"
    >
        {!! $label ?: "Label" !!}
        @isset($help)
            <x-help-tooltip
                :help="$help"
            ></x-help-tooltip>
        @endif
    </label>
    <input
        id="{{ $id ?? $name }}"
        type="{{ $type ?? "text"}}"
        name="{{ $name }}"
        value="{{ old($name) }}"
        {{ $attributes }}
        class="body_sm input-{{$name}} @error($name) border-pink-600 @enderror"
        @change="updateInput"
    />

    <div x-show="errors.{{$name}}" x-text="errors.{{$name}}" class="error text-left text-pink-400 pt-1 block"></div>
    @error($name)
        <div class="error text-left text-pink-400 pt-1 block">{{ $message }}</div>
    @enderror
</div>

@if($name == 'voucherCode')
    <script>
        let voucherCode = IMask(document.querySelector('input#voucherCode'), {
            mask: '****-****-****',
        });
    </script>
@elseif($name == 'tel')
    <script>
        let tel = IMask(document.querySelector('input#tel'), {
            mask: '(00) 0000-0000',
        });
    </script>
@endif
