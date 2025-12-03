import ls from 'prompt-sync';
const consola = ls();

let n1 = consola("ingrese la primer nota: ");
let n2 = consola("ingrese la segunda nota: ");
let n3 = consola("ingrese la tercera nota: ");

let n1float = parseFloat(n1);
let n2float = parseFloat(n2);
let n3float = parseFloat(n3);

const prom = (n1float+n2float+n3float)/3;

console.log("el promedio de las notas es: "+prom);

