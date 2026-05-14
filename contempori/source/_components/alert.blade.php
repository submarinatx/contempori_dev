<div
    x-data="{show: true}"
    x-show="show"
    x-init="setTimeout(() => show = false, 3000)"
    x-transition:leave-start
    class="flex flex-col fixed top-4 w-2/3 md:max-w-lg p-8">
    @foreach($alert as $type => $msg)
        <div
            x-show="show"
            class="{{
                    $type == 'success' ? 'bg-green-600 border-green-700' :
                    ($type == 'error' ? 'bg-pink-600 border-pink-700' :
                    'bg-blue-600 border-green-900')
                    }}
                    relative w-full bg-green-600 px-8 py-4 mb-4 rounded-2xl shadow-md border alert-success alert-block">
            <button
                type="button"
                @click="show = !show"
                class="absolute top-3 right-4 body_sm text-white"
                data-dismiss="alert"
            >×</button>
            <p class="caption text-white m-0">{{ $msg }}</p>
        </div>
    @endforeach
</div>
