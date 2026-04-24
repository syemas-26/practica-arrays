//Obtener el primer elemento del array//Dado un array, 
// retorna el primer elemento del mismo.

let muebles = ["silla", "mesa", "armario"];
let primero = muebles.shift();
console.log(primero); 
console.log(muebles); 

//Obtener el último elemento del array
// //Dado un array, retorna el último elemento del mismo.

let verduras = ["brocoli", "coliflor", "tomate"];
let ultimo = verduras.pop();
console.log(ultimo); 
console.log(verduras);

//Agregar un elemento al inicio del array
// //Agrega un elemento al inicio de un array y devuelve el array actualizado.

let colores = ["rosa", "violeta"];
colores.unshift("rojo"); 
console.log(colores);

//Eliminar el primer elemento del array
//Elimina el primer elemento de un array y devuelve el array resultante.

let frutas = ["manzana", "naranja", "plátano"];
let primer = frutas.shift();

console.log(primer); 
console.log(frutas); 

//Agregar un elemento al final del array
//Agrega un elemento al final de un array y devuelve el array actualizado.

let numeros = ["cinco", "ocho"];
numeros.push("tres");
console.log(numeros); 

//Eliminar el último elemento del array
//Elimina el último elemento de un array y devuelve el array resultante.

let fruits = ["manzana", "naranja", "plátano"];
let ultim = fruits.pop();
console.log(ultim); 
console.log(fruits); 

//Combinar dos arrays//Dado dos arrays, combínalos en uno solo y retorna el resultado.

let fruta = ["manzana", "naranja"];
let verdura = ["zanahoria", "espinaca"];
let mezcla = fruta.concat(verdura);
console.log(mezcla); 

//Encontrar si un array incluye un elemento
// Dado un array y un elemento, verifica si el array contiene ese elemento.

let fruitess = ["manzana", "naranja", "plátano"];
console.log(fruitess.includes("naranja")); 

//Buscar el índice de un elemento
//Dado un array y un elemento, encuentra el índice de la primera aparición de dicho elemento.

const array = [10, 20, 30, 20, 40];
const elemento = 20;
const indice = array.indexOf(elemento);
console.log(indice); 

//Reemplazar un elemento en un array
// Dado un array, reemplaza un elemento en un índice específico por otro y devuelve el array modificado.

let colors = ["rojo", "verde", "azul"];
colors[1] = "amarillo";
console.log(colors); 

//Sumar todos los elementos del array
// Dado un array de números, suma todos sus elementos y devuelve el resultado.

let numbres = [1, 2, 3, 4, 5];
let suma = numbres.reduce(function (acumulador, num) {
    return acumulador + num;}, 0);
console.log(suma); 

//Multiplicar todos los elementos del array
// Dado un array de números, multiplica cada elemento por un valor específico y devuelve el nuevo array.

let nums = [1, 2, 3, 4, 5];
let multiplicar = nums.reduce(function (acumulador, num) { 
        return acumulador * num;});
        
//Filtrar números mayores a un valor
// Dado un array de números y un valor, devuelve un nuevo array con los números que sean mayores a ese valor.

let numeross = [4, 9, 16, 25];
let encontrado = numeross.find(function (num) { 
        return num > 10;});
console.log(encontrado); 

//Verificar si todos los elementos son mayores a un número
// Dado un array de números y un valor, verifica si todos los elementos del array son mayores a ese valor.

const numerros = [12, 15, 20, 30];const valoor = 10;
const todosMayores = numerros.every(num => num > valoor);
console.log(todosMayores); 

//Obtener el primer elemento que cumple una condición
// Dado un array de números y un valor, encuentra el primer número que sea mayor al valor dado.

const numerss = [3, 8, 12, 5, 20];const valor = 10;
const resultado = numerss.find(num => num > valor);
console.log(resultado);

//Imprimir cada elemento del array
// Dado un array de números, recorre el array e imprime cada uno de sus elementos en la consola.


const numerosss = [1, 2, 3, 4, 5];
numeros.forEach(num => {
console.log(num);});

//Crear un array con el doble de cada número
// Dado un array de números, genera un nuevo array en el que cada número sea el doble de su valor original.

let numers = [1, 2, 3, 4, 5];
let duplicados = numers.map(function (num) {  return num * 2;});
console.log(duplicados); 

//Convertir un array de nombres en mayúsculas
// Dado un array de nombres (strings), genera un nuevo array donde cada nombre esté en mayúsculas.

const nombres = ["ana", "Luis", "maría", "José"];
const nombresMayus = nombres.map(nombre => nombre.toUpperCase());
console.log(nombresMayus);