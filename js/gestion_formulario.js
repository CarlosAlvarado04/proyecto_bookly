function validaFormulario() {
    let nombre = document.getElementById("nombre").value;
    let libro = document.getElementById("libro").value;
    let comentario = document.getElementById("comentario").value;
    if (nombre && libro && comentario) {
        alert(
            "Reseña enviada con éxito!\nNombre: " +
            nombre +
            "\nLibro: " +
            libro +
            "\nComentario: " +
            comentario);
        document.getElementById("resenaForm").reset();
    }
    /* Evitar envio de formulario */
    return false;
}