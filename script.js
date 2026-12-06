
// AÑO AUTOMÁTICO EN EL PIE DE PÁGINA
document.addEventListener("DOMContentLoaded", function () {

    const anio = document.getElementById("anio");

    if (anio) {
        anio.textContent = new Date().getFullYear();
    }

    // FORMULARIO DE CONTACTO
    const formulario = document.getElementById("formularioContacto");

    if (formulario) {

        formulario.addEventListener("submit", function (evento) {

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const mensaje = document.getElementById("mensaje").value.trim();
            const privacidad = document.getElementById("aceptarPrivacidad");

            if (nombre.length < 2) {
                evento.preventDefault();
                alert("Por favor, escribe tu nombre completo.");
                return;
            }

            if (!correo || !correo.includes("@")) {
                evento.preventDefault();
                alert("Por favor, escribe un correo electrónico válido.");
                return;
            }

            if (mensaje.length < 5) {
                evento.preventDefault();
                alert("Tu mensaje debe contener al menos 5 caracteres.");
                return;
            }

            if (!privacidad.checked) {
                evento.preventDefault();
                alert("Debes aceptar el aviso de privacidad.");
                return;
            }

            // IMPORTANTE:
            // No se utiliza preventDefault cuando los datos son válidos.
            // El formulario se envía directamente a FormSubmit.
        });
    }
});
