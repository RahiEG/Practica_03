let input = document.getElementById("campoTexto");

input.addEventListener("keydown", function(evento) {
    console.log("Tecla: ", evento.key, "- Codigo: ", evento.code);
});