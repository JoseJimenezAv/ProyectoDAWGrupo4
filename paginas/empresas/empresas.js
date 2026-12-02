const CLAVE_STORAGE = "empresas";
const contenedor = document.getElementById("listaEmpresas");
const filtroProvincia = document.getElementById("filtroProvincia");
const contadorEmpresas = document.getElementById("contadorEmpresas");
const textoContador = document.getElementById("textoContador");

const ICONO_TELEFONO =
    '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';

const ICONO_CORREO =
    '<svg class="icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>';

const ICONO_UBICACION =
    '<svg class="icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z"/><path d="M9 3v15M15 6v15"/></svg>';

let empresas = [];

function cargarEmpresas() {
    try {
        const guardado = localStorage.getItem(CLAVE_STORAGE);
        const lista = guardado ? JSON.parse(guardado) : [];
        return Array.isArray(lista) ? lista : [];
    } catch (e) {
        return [];
    }
}

function iniciales(nombre) {
    const palabras = nombre.trim().split(/\s+/);
    const primera = palabras[0].charAt(0);
    const segunda = palabras.length > 1 ? palabras[1].charAt(0) : palabras[0].charAt(1);
    return (primera + segunda).toUpperCase();
}

function crearLinea(icono, texto) {
    const linea = document.createElement("p");
    linea.insertAdjacentHTML("afterbegin", icono);
    const span = document.createElement("span");
    span.textContent = texto;
    linea.appendChild(span);
    return linea;
}

function crearTarjeta(empresa) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "company-card";

    // Logo con iniciales
    const arriba = document.createElement("div");
    arriba.className = "company-top";
    const logo = document.createElement("span");
    logo.className = "company-logo";
    logo.textContent = iniciales(empresa.razonSocial);
    arriba.appendChild(logo);
    tarjeta.appendChild(arriba);

    // Nombre
    const titulo = document.createElement("h3");
    titulo.textContent = empresa.razonSocial;
    tarjeta.appendChild(titulo);

    // Ubicación
    tarjeta.appendChild(crearLinea(ICONO_UBICACION, empresa.provincia + ", Ecuador"));
    tarjeta.lastChild.className = "location";

    // Descripción
    const descripcion = document.createElement("p");
    descripcion.className = "descripcion";
    descripcion.textContent = empresa.descripcion;
    tarjeta.appendChild(descripcion);

    // Tipos de viaje
    const tags = document.createElement("div");
    tags.className = "tags";
    (empresa.tipos || []).forEach(function (tipo) {
        const span = document.createElement("span");
        span.textContent = tipo;
        tags.appendChild(span);
    });
    tarjeta.appendChild(tags);

    // Panel de contacto (oculto hasta pulsar el botón)
    const panel = document.createElement("div");
    panel.className = "company-contact";
    panel.appendChild(crearLinea(ICONO_TELEFONO, empresa.telefono));
    panel.appendChild(crearLinea(ICONO_CORREO, empresa.correo));
    tarjeta.appendChild(panel);

    // Botón
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "btn";
    boton.textContent = "Ver contacto";
    boton.setAttribute("aria-expanded", "false");
    boton.addEventListener("click", function () {
        const visible = panel.classList.toggle("visible");
        boton.textContent = visible ? "Ocultar contacto" : "Ver contacto";
        boton.setAttribute("aria-expanded", String(visible));
    });
    tarjeta.appendChild(boton);

    return tarjeta;
}

function llenarProvincias() {
    const actual = filtroProvincia.value;

    const provincias = Array.from(new Set(empresas.map(function (e) {
        return e.provincia;
    }))).sort(function (a, b) {
        return a.localeCompare(b, "es");
    });

    filtroProvincia.replaceChildren();

    const todas = document.createElement("option");
    todas.value = "";
    todas.textContent = "Todas";
    filtroProvincia.appendChild(todas);

    provincias.forEach(function (provincia) {
        const opcion = document.createElement("option");
        opcion.value = provincia;
        opcion.textContent = provincia;
        filtroProvincia.appendChild(opcion);
    });

    // Mantiene la selección si todavía existe
    filtroProvincia.value = provincias.includes(actual) ? actual : "";
}

function renderEmpresas() {
    const seleccionada = filtroProvincia.value;

    const lista = empresas.filter(function (e) {
        return seleccionada === "" || e.provincia === seleccionada;
    });

    contenedor.replaceChildren();

    if (lista.length === 0) {
        const vacio = document.createElement("p");
        vacio.className = "sin-resultados";
        vacio.textContent = empresas.length === 0
            ? "Aún no hay empresas registradas."
            : "No hay empresas en esta provincia.";
        contenedor.appendChild(vacio);
    }

    lista.forEach(function (empresa) {
        contenedor.appendChild(crearTarjeta(empresa));
    });

    contadorEmpresas.textContent = lista.length;
    textoContador.textContent = lista.length === 1 ? "empresa encontrada" : "empresas encontradas";
}

function actualizar() {
    empresas = cargarEmpresas();
    llenarProvincias();
    renderEmpresas();
}

filtroProvincia.addEventListener("change", renderEmpresas);

window.addEventListener("storage", function (evento) {
    if (evento.key === CLAVE_STORAGE) actualizar();
});

actualizar();