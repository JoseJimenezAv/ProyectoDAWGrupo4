const formulario = document.getElementById('form-contacto');
const campoNombre = document.getElementById('nombre');
const campoCorreo = document.getElementById('correo');
const campoAsunto = document.getElementById('asunto');
const campoMensaje = document.getElementById('mensaje');
const mensajeConfirmacion = document.getElementById('mensaje-confirmacion');

const todosLosCampos = [campoNombre, campoCorreo, campoAsunto, campoMensaje];

function mostrarError(campo, mensaje) {
    campo.classList.add('campo-invalido');
    document.getElementById('error-' + campo.id).textContent = mensaje;
}

function limpiarErrores() {
    todosLosCampos.forEach(function(campo) {
        campo.classList.remove('campo-invalido');
        document.getElementById('error-' + campo.id).textContent = '';
    });
    mensajeConfirmacion.textContent = '';
    mensajeConfirmacion.classList.remove('error');
}

function mostrarMensaje(texto, esError) {
    mensajeConfirmacion.textContent = texto;
    if (esError) {
        mensajeConfirmacion.classList.add('error');
    } else {
        mensajeConfirmacion.classList.remove('error');
    }
}

function validarFormulario() {
    limpiarErrores();
    let valido = true;
    let primerError = null;

    function marcar(campo) {
        if (!primerError) primerError = campo;
        valido = false;
    }

    const nombre = campoNombre.value.trim();
    const correo = campoCorreo.value.trim();
    const asunto = campoAsunto.value;
    const mensaje = campoMensaje.value.trim();

    // NOMBRE
    if (nombre === '') {
        mostrarError(campoNombre, 'El nombre completo es obligatorio.');
        marcar(campoNombre);
    } else if (nombre.length < 3 || nombre.length > 60) {
        mostrarError(campoNombre, 'El nombre debe tener entre 3 y 60 caracteres.');
        marcar(campoNombre);
    } else if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]+$/.test(nombre)) {
        mostrarError(campoNombre, 'El nombre solo puede tener letras, espacios, puntos, guiones o apóstrofes.');
        marcar(campoNombre);
    }

    // CORREO
    if (correo === '') {
        mostrarError(campoCorreo, 'El correo electrónico es obligatorio.');
        marcar(campoCorreo);
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
        mostrarError(campoCorreo, 'Ingresa un correo válido, por ejemplo tucorreo@email.com.');
        marcar(campoCorreo);
    }

    // ASUNTO
    if (asunto === '') {
        mostrarError(campoAsunto, 'Selecciona un asunto para tu consulta.');
        marcar(campoAsunto);
    }

    // MENSAJE
    if (mensaje === '') {
        mostrarError(campoMensaje, 'El mensaje es obligatorio.');
        marcar(campoMensaje);
    } else if (mensaje.length < 10) {
        mostrarError(campoMensaje, `El mensaje debe tener al menos 10 caracteres (llevas ${mensaje.length}).`);
        marcar(campoMensaje);
    } else if (mensaje.length > 500) {
        mostrarError(campoMensaje, `El mensaje no puede pasar de 500 caracteres (llevas ${mensaje.length}).`);
        marcar(campoMensaje);
    }

    if (primerError) primerError.focus();

    return valido;
}

// Obtener todos los botones de preguntas
const botonesPreguntas = document.querySelectorAll('.pregunta-boton');
// Recorrer las preguntas
botonesPreguntas.forEach(function(boton) {
    boton.addEventListener('click', function() {
        // Obtener la pregunta seleccionada
        const preguntaActual = boton.parentElement;
        // Obtener su respuesta
        const respuestaActual = preguntaActual.querySelector('.respuesta');
        // Comprobar si la pregunta está abierta
        const estaAbierta = boton.getAttribute('aria-expanded') === 'true';

        // Cerrar todas las preguntas
        botonesPreguntas.forEach(function(otroBoton) {
            const otraPregunta = otroBoton.parentElement;
            const otraRespuesta = otraPregunta.querySelector('.respuesta');
            otroBoton.setAttribute('aria-expanded', 'false');
            otraPregunta.classList.remove('activa');
            otraRespuesta.style.maxHeight = null;
        });

        // Abrir la pregunta seleccionada
        if (!estaAbierta) {
            boton.setAttribute('aria-expanded', 'true');
            preguntaActual.classList.add('activa');
            respuestaActual.style.maxHeight = respuestaActual.scrollHeight + 'px';
        }
    });
});

// Quita el error de un campo mientras el usuario lo corrige
todosLosCampos.forEach(function(campo) {
    const evento = campo.tagName === 'SELECT' ? 'change' : 'input';
    campo.addEventListener(evento, function() {
        campo.classList.remove('campo-invalido');
        document.getElementById('error-' + campo.id).textContent = '';
    });
});

formulario.addEventListener('submit', function(event) {
    event.preventDefault();

    if (!validarFormulario()) {
        mostrarMensaje('Revisa los campos señalados antes de continuar.', true);
        return;
    }

    formulario.reset();
    limpiarErrores();
    mostrarMensaje('¡Mensaje enviado correctamente! Gracias por comunicarte con ViajeEC.', false);
});