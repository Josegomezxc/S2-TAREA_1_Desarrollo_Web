

let boton     = document.getElementById("btn-info");
let textoExtra = document.getElementById("texto-extra");

boton.addEventListener("click", function() {
    if (textoExtra.classList.contains("oculto")) {
        textoExtra.classList.replace("oculto", "visible");
        boton.textContent = "Ocultar información";
    } else {
        textoExtra.classList.replace("visible", "oculto");
        boton.textContent = "Mostrar más información";
    }
});

function validarNombre() {
    let campo = document.getElementById("campo-nombre");
    let valor = document.getElementById("nombre").value.trim();
    let esValido = valor.length >= 3;
    marcarCampo(campo, esValido);
    return esValido;
}

function validarCorreo() {
    let campo = document.getElementById("campo-correo");
    let valor = document.getElementById("correo").value.trim();
    let formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let esValido = formato.test(valor);
    marcarCampo(campo, esValido);
    return esValido;
}

function validarClave() {
    let campo = document.getElementById("campo-clave");
    let valor = document.getElementById("clave").value;
    let esValido = valor.length >= 8;
    marcarCampo(campo, esValido);
    return esValido;
}

function marcarCampo(campo, esValido) {
    if (esValido) {
        campo.classList.remove("campo-mal");
        campo.classList.add("campo-ok");
    } else {
        campo.classList.remove("campo-ok");
        campo.classList.add("campo-mal");
    }
}

document.getElementById("nombre").addEventListener("input", validarNombre);
document.getElementById("correo").addEventListener("input", validarCorreo);
document.getElementById("clave").addEventListener("input",  validarClave);

let formulario = document.getElementById("formulario");
let mensaje    = document.getElementById("mensaje");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    let nombreOk = validarNombre();
    let correoOk = validarCorreo();
    let claveOk  = validarClave();
    let terminosOk = document.getElementById("terminos").checked;

    if (!nombreOk || !correoOk || !claveOk) {
        mostrarMensaje("Corrige los campos marcados en rojo.", "error");
        return;
    }

    if (!terminosOk) {
        mostrarMensaje("Debes aceptar los términos y condiciones.", "error");
        return;
    }

    let nombre = document.getElementById("nombre").value.trim();
    mostrarMensaje("¡Formulario enviado! Bienvenido, " + nombre + ".", "exito");

    formulario.reset();
    ["campo-nombre", "campo-correo", "campo-clave"].forEach(function(id) {
        document.getElementById(id).className = "campo";
    });
});


function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
}