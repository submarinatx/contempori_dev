@php
    $institutions = [
        ['value'=>'cecyte','name'=>'Cecyte'],
        ['value'=>'udeg','name'=>'Universidad de Guadalajara'],
        ['value'=>'other','name'=>'Otra...'],
    ];

    $states = json_decode(file_get_contents( URL::asset('/js/mx-states.json') ), true);
@endphp

<div
    x-data="ContactForm()"
    class="w-full text-center justify-center md:w-2/3 bg-white rounded-2xl py-16 px-8"
>
    <h5>Contáctanos</h5>
    <form
        id="contactForm"
        @submit.prevent="handleSubmit()"
    >
        @csrf
        <x-input
            label="Nombre"
            name="firstName"
            x-model="formdata.firstName"
        ></x-input>
        <x-input
            label="Apellidos"
            name="lastName"
            x-model="formdata.lastName"
        ></x-input>
        <x-input
            type="email"
            label="Correo"
            name="email"
            x-model="formdata.email"
        ></x-input>
        <x-input
            type="tel"
            label="Teléfono celular"
            name="tel"
            x-model="formdata.tel"
            @change="updateTel"
        ></x-input>
        <x-select
            label="Estado de la república"
            name="state"
            :options="$states"
            x-model="formdata.state"
        ></x-select>
        <x-select
            label="Institución educativa"
            name="institution"
            :options="$institutions"
            x-model="formdata.institution"
        ></x-select>
        <x-input
            label="Plantel"
            name="campus"
            x-model="formdata.campus"
        ></x-input>

        <div class="mt-8">
            <button class="button">Enviar</button>
        </div>
    </form>
</div>

@if($alert = Session::get('alert'))
    <x-alert
        :alert="$alert"
    ></x-alert>
@endif

<script>
    function ContactForm() {
        let formData = Alpine.reactive({})
        let errors = Alpine.reactive({})

        function validateEmail(email) {
            const regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
            return regex.test(email)
        }

        function updateInput(e) {
            formData[e.target.name] = e.target.value
        }

        function updateTel() {
            formData.tel = tel.unmaskedValue
        }

        function handleSubmit() {

            if (formData.firstName && validateEmail(formData.email)) {
                this.$el.action = "/contact"
                this.$el.method = "POST"
                this.$el.submit()
            }
            else {
                formData.firstName ? errors.firstName = null : errors.firstName = "Por favor ingresa un nombre"
                validateEmail(formData.email) ? errors.email = null : errors.email = "Por favor verifica tu correo"
                formData.tel ? errors.tel = null : errors.tel = "Por favor ingresa tu teléfono celular"

                console.log(errors)
            }
        }

        console.log('FormData', formData)
        return {
            formData,
            errors,
            updateInput,
            updateTel,
            handleSubmit,
        }
    }
</script>
