const cajaTexto=document.querySelector("input");
cajaTexto.addEventListener("keydown",function(e){

    console.log("presionaste la tecla " + e.key)
},{once:true});