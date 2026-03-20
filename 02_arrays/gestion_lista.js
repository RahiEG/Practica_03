let tareas = ["Estudiar JS", "Hacer ejercicio"];

tareas.push("Comprar comida");

console.log("Lista actual:", tareas);

let ultimo = tareas.slice(0, -1);

console.log("Eliminado:", ultimo);

console.log("Primer elemento:", tareas[0]);

let numeros = [];

for (let i = 0; i < 10; i++) {
    numeros.push(Math.floor(Math.random() * 100));
}

let suma = 0;

for (let i = 0; i < numeros.length; i++) {
    suma += numeros[i];
}

console.log("Numeros:", numeros);
console.log("Suma total:", suma);