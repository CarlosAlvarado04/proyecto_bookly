function validaFormulario() {
    /* Cancela comportamiento predefinido en formulario */
    /* event.preventDefault; */
    /* Obtener datos del formulario */
    let nombre = document.getElementById("nombre").value;
    let libro = document.getElementById("libro").value;
    let comentario = document.getElementById("comentario").value;
    let puntuacion = document.getElementById("puntuacion").value;
    let form = document.getElementById("resenaForm");
      
    /* Validar el ingreso de los campos */
    if (!nombre || !libro || !comentario || !puntuacion) {
        form.classList.add("was-validated");
        return;
    }
    // Construir la reseña
    let resenaHTML = `
            <div class="col-md-4 reseña" data-puntuacion="${puntuacion}">
            <div class="card">
            <div class="card-body">
            <h5 class="card-title">${libro}</h5>
            <h6 class="card-subtitle mb-2 text-muted">Por ${nombre}</h6>
            <p class="card-text">Puntuación: ${puntuacion} estrellas</p>
            <p class="card-text">${comentario}</p>
            </div>
            </div>
            </div> `;
    alert("Reseña:" + resenaHTML);
    document.getElementById("listaResenas").innerHTML +=
        resenaHTML;
    /* Limpiar formulario */
    form.reset();
    form.classList.remove("was-validated");
    return false;
}
function filtroPuntuacion() {
    let filtro = document.getElementById("filtroPuntuacion").value;
    document.querySelectorAll(".reseña").forEach((reseña) => {
        let puntuacion = reseña.getAttribute("data-puntuacion");
        if (filtro === " " || puntuacion >= filtro) {
            reseña.style.display = "block";
        }
        else {
            reseña.style.display = "none";
        }
    });
}