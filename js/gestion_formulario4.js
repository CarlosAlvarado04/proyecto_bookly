function validaFormulario() {
    event.preventDefault();
    let nombre = document.getElementById("nombre").value.trim();
    let libro = document.getElementById("libro").value.trim();
    let puntuacion = document.getElementById("puntuacion").value;
    let comentario = document.getElementById("comentario").value.trim();
    let form = document.getElementById("reseñaForm");
    if (!nombre || !libro || !comentario) {
        form.classList.add("was-validated");
        return;
    }
    form.reset();
    form.classList.remove("was-validated");
    // Crear objeto reseña
    let nuevaResena = { nombre, libro, puntuacion, comentario };
    // Obtener reseñas guardadas o crear un arreglo vacio
    let resenas = JSON.parse(localStorage.getItem("resenas_libros")) || [];
    // Agregar nueva reseña al arreglo
    resenas.push(nuevaResena);
    // Guardar en LocalStorage
    localStorage.setItem("resenas_libros", JSON.stringify(resenas));
    // Volver a mostrar reseñas
    leer_resenas();
}
function filtroPuntuacion() {
    let filtro = document.getElementById("filtroPuntuacion").value;
    document.querySelectorAll(".reseña").forEach((reseña) => {
        let puntuacion = reseña.getAttribute("data-puntuacion");
        if (filtro === "" || puntuacion >= filtro) {
            reseña.style.display = "block";
        } else {
            reseña.style.display = "none";
        }
    });
}
function leer_resenas() {
    // Verificar si existe arreglo JSON de reseñas
    let resenas = JSON.parse(localStorage.getItem("resenas_libros")) || [];
    mostrar_resenas(resenas);
}
function mostrar_resenas(resenas) {
    let listado_resenas = document.getElementById("listaReseñas");
    listado_resenas.innerHTML = "";
    resenas.forEach((resena, index) => {
        let reseñaHTML = `
<div class="col-md-4 reseña" data-puntuacion="${resena.puntuacion}">
<div class="card">
<div class="card-body">
<h5 class="card-title">${resena.libro}</h5>
<h6 class="card-subtitle mb-2 text-muted">Por ${resena.nombre}</h6>
<p class="card-text">Puntuación: ${resena.puntuacion} estrellas</p>
<p class="card-text">${resena.comentario}</p>
<button class="btn btn-danger btn-sm float-end"
onclick="eliminarResena(${index})">Eliminar</button>
</div>
</div>
</div>`;
        document.getElementById("listaReseñas").innerHTML += reseñaHTML;
    });
}
function eliminarResena(index) {
    let resenas = JSON.parse(localStorage.getItem("resenas_libros")) || [];
    resenas.splice(index, 1); // Eliminar reseña seleccionada
    localStorage.setItem("resenas_libros", JSON.stringify(resenas));
    mostrar_resenas(resenas);
}
window.addEventListener("load", (event) => {
    console.log("page is fully loaded");
    leer_resenas();
});