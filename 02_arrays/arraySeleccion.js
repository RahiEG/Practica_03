const listaMixta=[23,"Hola",false,"257"]
console.log(listaMixta);
console.log("El tercer elemento de la lista es: ",listaMixta[2])

let sumaElementosLista=listaMixta[0]+listaMixta[3];

console.log("La suma del primero mas el cuarto elemento es: ",sumaElementosLista);
console.log("El primer elemento es tipo: ", typeof listaMixta[0] );
console.log("El cuarto elemento es tipo: ", typeof listaMixta[3] );

let restaElementosLista=listaMixta[0]-listaMixta[3];
console.log("La resta del primero menos el cuarto elemento es: ",restaElementosLista);

listaMixta[3]="Este es un nuevo valor";
console.log("Lista modificada", listaMixta);

console.log("Longitud de la lista:", listaMixta.length);

listaMixta[15]="Este valor esta en la posicion 16";
console.log("Lista modificada en un indice mayor a su longitud:", listaMixta.length);

console.log("Elemento sin valor en la lista: ",listaMixta[7])

console.log("--- Añadir elementos al final de la lista manualmente ---")

listaMixta[listaMixta.length]="Ultimo elemento";

console.log("lista con elemento añadido al final: ", listaMixta)

console.log("--- Añadir elementos al final de la lista con el metodo push ---")

listaMixta.push(45, "otro", true)

console.log("Lista despues de aplicar el metodo push con el valor 45 ", listaMixta)

let elementoEliminado=listaMixta.pop();
console.log("Elemento eliminado: ", elementoEliminado)

console.log("Aplicando el metodo pop()",listaMixta)

console.log("--- Añadir elementos al inicio de la lista con el metodo unshift ---")

let tamanioLista=listaMixta.unshift("Primer elemento", "Segundo elemento")

console.log("Lista con elementos añadidos al inicio del array: ", listaMixta, "Tamaño lista nueva", tamanioLista)
let elementoEliminadoPrimero=listaMixta.shift()

console.log("Lista con elementos eliminados al inicio del array: ", listaMixta, "Elemento eliminado: ", elementoEliminadoPrimero)

listaMixta.unshift(elementoEliminadoPrimero)
console.log(listaMixta)