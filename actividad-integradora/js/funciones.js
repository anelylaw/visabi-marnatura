
$(document).ready(function () {

    // 1. Identificar la página actual
    let paginaActual = window.location.pathname.split("/").pop();

    if (paginaActual === "") {
        paginaActual = "index.html";
    }


    // 2. Resaltar la opción correspondiente del menú
    $(".navbar-nav .nav-link").each(function () {

        let enlace = $(this).attr("href");

        if (enlace === paginaActual) {

            $(this).addClass("active");
            $(this).attr("aria-current", "page");

        } else {

            $(this).removeClass("active");
            $(this).removeAttr("aria-current");

        }

    });


    // 3. Actualizar automáticamente el año
    let anioActual = new Date().getFullYear();

    $(".pie-pagina p").each(function () {

        if ($(this).text().includes("Todos los derechos reservados")) {

            $(this).text(
                "© " + anioActual +
                " VISABI MARNATURA. Todos los derechos reservados."
            );

        }

    });


    // 4. Cerrar el menú móvil
    $(".navbar-nav .nav-link").on("click", function () {

        let menu = $("#menu");

        if (menu.hasClass("show")) {

            let menuBootstrap =
                bootstrap.Collapse.getInstance(menu[0]);

            if (menuBootstrap) {
                menuBootstrap.hide();
            }

        }

    });


    // 5. Buscador interactivo del catálogo
    $("#buscarProducto").on("input", function () {

        let busqueda = $(this).val().toLowerCase().trim();

        let filas = $("#tablaProductos tr").not("#sinResultados");

        let encontrados = 0;

        filas.each(function () {

            let contenido = $(this).text().toLowerCase();

            if (contenido.includes(busqueda)) {

                $(this).show();
                encontrados++;

            } else {

                $(this).hide();

            }

        });


        if (encontrados === 0) {

            $("#sinResultados").show();

        } else {

            $("#sinResultados").hide();

        }


        if (busqueda !== "") {

            $("#resultadoBusqueda").text(
                "Productos encontrados: " + encontrados
            );

        } else {

            $("#resultadoBusqueda").text("");

        }

    });


    // 6. Validación del formulario de registro
    $("#formularioRegistro").on("submit", function (evento) {

        evento.preventDefault();

        let formulario = this;

        // Comprobar que todos los campos obligatorios sean válidos
        if (!formulario.checkValidity()) {

            evento.stopPropagation();

            $(formulario).addClass("was-validated");

            $("#mensajeRegistro").hide();

            return;

        }


        // Obtener los datos del formulario
        let nombre = $("#nombre").val().trim();

        let interes = $("#interes").val();


        // Mostrar confirmación
        $("#mensajeRegistro")
            .removeClass("alert-danger")
            .addClass("alert-success")
            .html(
                "<strong>¡Registro completado!</strong><br>" +
                "Gracias, " + $("<div>").text(nombre).html() +
                ". Tu información fue validada correctamente.<br>" +
                "Tema de interés: " + $("<div>").text(interes).html() + "."
            )
            .show();


        // Limpiar los campos
        formulario.reset();

        $(formulario).removeClass("was-validated");

    });


    // 7. Limpiar mensajes cuando se reinicia el formulario
    $("#formularioRegistro").on("reset", function () {

        $("#mensajeRegistro").hide();

        $(this).removeClass("was-validated");

    });


    // 8. Mensaje de confirmación en consola
    console.log(
        "VISABI MARNATURA se ha cargado correctamente."
    );

});
