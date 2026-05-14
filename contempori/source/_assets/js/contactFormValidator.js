export default function ContactForm(form) {
    let formData = Alpine.reactive({})
    let errors = Alpine.reactive({})

    function validateEmail(email) {
        const regex = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
        return regex.test(email)
    }

    function updateInput(e) {
        formData[e.target.name] = e.target.value
    }

    function handleSubmit() {

        if (formData.firstName && validateEmail(formData.email)) {
            this.$el.action = "/contact"
            this.$el.method = "POST"
            this.$el.submit()
        }
        else {
            validateEmail(formData.email) ? errors.email = null : errors.email = "Por favor verifica tu correo"
            formData.firstName ? errors.firstName = null : errors.firstName = "Por favor ingresa un nombre"

            console.log(errors)
        }
    }

    return {
        formData,
        errors,
        updateInput,
        handleSubmit,
    }
}
