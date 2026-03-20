const carro ={
    marca: "Chevrolet",
    modelo: "Chevy 2004",
    color: "Vino",
};

console.log("Su vehiculo es: ", carro);

const persona = {};
console.log(persona)
persona.nombre="Juan";
console.log(persona)
persona.apellido="peros";
persona["edad"]=20;
persona["colorOjos"]="Negros";
console.log(persona)

const persona2= {
 nombre:"Pedro",
 apellido:"González",
 edad:20,
 colorOjos:"Pardos",
 saludar:function(){
    console.log("Hola, mi nombre es",this.nombre," y tengo",this.edad,"años")
 }
};

console.log(persona2);

persona.caminar=function(){
    console.log("Estoy caminando");
};
persona["Correr"]=function(){
    console.log("Estoy corriendo");
}

console.log(persona);

persona.Correr();
persona.caminar();
persona2.saludar();

persona.saludar=function(nombre,edad){
    let saludo="Que onda raza, soy"+ nombre + " y tengo "+ edad + " años."
    return saludo;
}
console.log(persona);
console.log(persona.saludar(persona.nombre,persona.edad));