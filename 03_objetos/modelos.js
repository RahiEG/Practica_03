let usuario = {
    nombre: "Rahi",
    rol: "Estudiante",
    saludar: function() {
        console.log("Hola soy " + this.nombre + " y soy " + this.rol);
    }
};

usuario.saludar();

usuario.edad = 20;

console.log(usuario);

let coche = {
    marca: "Toyota",
    modelo: "Corolla",
    encendido: false,

    arrancar: function() {
        if (this.encendido === true) {
            console.log("No necesitas arrancar, ya esta arrancado ");
        } else {
            this.encendido = true;
            console.log("¡¡ El carro ha arrancado, muy bien !!");
        }
    }
};

coche.arrancar();
coche.arrancar();