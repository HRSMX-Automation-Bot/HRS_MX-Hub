"use strict";

/* =====================================
   CONFIGURACIÓN DEL SITIO
===================================== */

const configuracionSitio = {
    titulo: "Conoce tus beneficios",

    descripcion:
        "Consulta la información disponible sobre los beneficios que tienes como asociado.",

    beneficios: [
        {
            icono: "$",
            titulo: "Beneficios económicos",
            descripcion:
                "Conoce los programas, pagos y apoyos económicos disponibles para los asociados.",
            enlace: "documents/beneficios.pdf"
        },
        {
            icono: "+",
            titulo: "Salud y bienestar",
            descripcion:
                "Consulta información relacionada con servicios médicos, bienestar y apoyo para ti y tu familia.",
            enlace: "documents/beneficios.pdf"
        },
        {
            icono: "A",
            titulo: "Aprendizaje y desarrollo",
            descripcion:
                "Descubre oportunidades de capacitación, desarrollo profesional y crecimiento.",
            enlace: "documents/beneficios.pdf"
        }
    ]
};


/* =====================================
   ELEMENTOS DEL DOM
===================================== */

const tituloPrincipal =
    document.getElementById("tituloPrincipal");

const descripcionPrincipal =
    document.getElementById("descripcionPrincipal");

const contenedorBeneficios =
    document.getElementById("contenedorBeneficios");

const btnCompartir =
    document.getElementById("btnCompartir");

const toast =
    document.getElementById("toast");

const anioActual =
    document.getElementById("anioActual");


/* =====================================
   INICIALIZACIÓN
===================================== */

document.addEventListener("DOMContentLoaded", inicializarPagina);

function inicializarPagina() {
    cargarConfiguracion();
    renderizarBeneficios();
    configurarEventos();
    establecerAnioActual();
}


/* =====================================
   CONFIGURACIÓN DE CONTENIDO
===================================== */

function cargarConfiguracion() {
    tituloPrincipal.textContent =
        configuracionSitio.titulo;

    descripcionPrincipal.textContent =
        configuracionSitio.descripcion;

    document.title =
        configuracionSitio.titulo;
}


/* =====================================
   TARJETAS DE BENEFICIOS
===================================== */

function renderizarBeneficios() {
    contenedorBeneficios.innerHTML = "";

    configuracionSitio.beneficios.forEach((beneficio) => {
        const tarjeta = crearTarjetaBeneficio(beneficio);

        contenedorBeneficios.appendChild(tarjeta);
    });
}

function crearTarjetaBeneficio(beneficio) {
    const article = document.createElement("article");

    article.className = "beneficio-card";

    article.innerHTML = `
        <div class="beneficio-icon">
            ${escaparHTML(beneficio.icono)}
        </div>

        <h3>
            ${escaparHTML(beneficio.titulo)}
        </h3>

        <p>
            ${escaparHTML(beneficio.descripcion)}
        </p>

        <a
            href="${escaparAtributo(beneficio.enlace)}"
            target="_blank"
            rel="noopener noreferrer"
            class="beneficio-link"
        >
            Consultar información
        </a>
    `;

    return article;
}


/* =====================================
   EVENTOS
===================================== */

function configurarEventos() {
    btnCompartir.addEventListener("click", compartirPagina);
}


/* =====================================
   COMPARTIR
===================================== */

async function compartirPagina() {
    const datosCompartir = {
        title: document.title,
        text: configuracionSitio.descripcion,
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(datosCompartir);

            return;
        }

        await copiarEnlace();
    } catch (error) {
        if (error.name !== "AbortError") {
            console.error(
                "No fue posible compartir la página:",
                error
            );

            mostrarToast(
                "No fue posible compartir el enlace"
            );
        }
    }
}

async function copiarEnlace() {
    try {
        await navigator.clipboard.writeText(
            window.location.href
        );

        mostrarToast("Enlace copiado");
    } catch (error) {
        console.error(
            "No fue posible copiar el enlace:",
            error
        );

        mostrarToast(
            "Copia el enlace desde la barra del navegador"
        );
    }
}


/* =====================================
   TOAST
===================================== */

function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.classList.add("show");

    window.setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);
}


/* =====================================
   FOOTER
===================================== */

function establecerAnioActual() {
    anioActual.textContent =
        new Date().getFullYear();
}


/* =====================================
   SEGURIDAD BÁSICA
===================================== */

function escaparHTML(valor) {
    return String(valor)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function escaparAtributo(valor) {
    return escaparHTML(valor);
}