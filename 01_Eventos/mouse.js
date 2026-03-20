let caja = document.getElementById("caja");
let btn = document.getElementById("miBoton");

caja.addEventListener("mouseover", function() {
    caja.style.background = "orange";
});

caja.addEventListener("mouseout", function() {
    caja.style.background = "gray";
});

btn.addEventListener("click", function() {
    console.log("Accion ejecutada una sola vez");
}, { once: true });