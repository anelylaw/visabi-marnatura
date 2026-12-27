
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


    // 3. Actualizar automáticamente el año del sitio
    let anioActual = new Date().getFullYear();

    $(".pie-pagina p").each(function () {

        if ($(this).text().includes("Todos los derechos reservados")) {

            $(this).text(
                "© " + anioActual +
                " VISABI MARNATURA. Todos los derechos reservados."
            );

        }

    });


    // 4. Cerrar el menú móvil después de seleccionar una opción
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


        // Revisar cada producto de la tabla
        filas.each(function () {

            let contenido = $(this).text().toLowerCase();

            if (contenido.includes(busqueda)) {

                $(this).show();
                encontrados++;

            } else {

                $(this).hide();

            }

        });


        // Mostrar mensaje cuando no hay coincidencias
        if (encontrados === 0) {

            $("#sinResultados").show();

        } else {

            $("#sinResultados").hide();

        }


        // Mostrar cantidad de resultados
        if (busqueda !== "") {

            $("#resultadoBusqueda").text(
                "Productos encontrados: " + encontrados
            );

        } else {

            $("#resultadoBusqueda").text("");

        }

    });


    // 6. Mensaje de confirmación en la consola
    console.log(
        "VISABI MARNATURA se ha cargado correctamente."
    );

});
