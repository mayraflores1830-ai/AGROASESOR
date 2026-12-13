
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    document.getElementById("respuesta").textContent =
        "¡Gracias por contactar con AgroAsesor!";

    formulario.reset();

});

// ABRIR LA RESEÑA DEL INGENIERO
function abrirResena() {
    document.getElementById("ventanaResena").style.display = "flex";
}

// CERRAR LA RESEÑA DEL INGENIERO
function cerrarResena() {
    document.getElementById("ventanaResena").style.display = "none";
}

// CERRAR AL HACER CLIC FUERA DE LA VENTANA
document.getElementById("ventanaResena").addEventListener("click", function(event) {
    if (event.target === this) {
        cerrarResena();
    }
});

// CERRAR CON LA TECLA ESCAPE
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        cerrarResena();
    }
});
