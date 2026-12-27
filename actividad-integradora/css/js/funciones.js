
/* =================================
   VISABI MARNATURA
   Funciones JavaScript y jQuery
================================= */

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

    $(".pie-pagina p").last().text(
        "© " + anioActual +
        " VISABI MARNATURA. Todos los derechos reservados."
    );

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

    // 5. Mensaje de confirmación en la consola
    console.log(
        "VISABI MARNATURA se ha cargado correctamente."
    );

});
