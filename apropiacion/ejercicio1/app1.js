import ls from 'prompt-sync';
const consola = ls();

let base = consola("ingrese la base del terreno en metros: ");
let altura = consola(" ingrese la altura del terreno en metros: ");

let baseInt = parseInt(base);
let alturaInt = parseInt(altura);

const area = baseInt * alturaInt;
const perimetro = (baseInt + alturaInt)*2

console.log("el area es: "+area+"\nel perimetro es: "+perimetro);