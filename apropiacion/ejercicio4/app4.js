import ls from 'prompt-sync';
const consola = ls();

let n1 = parseInt(consola("ingrese el primer numero: "));

const r1 = ((((n1+10)/5+3*2-4)*(n1+10)/5+3*2-4)+(n1+10)/5+3*2-4);

console.log("la respuesta es: "+r1);

//hacia falta logica de parentesis en las operaciones y conectores que dieran a entender
//las operacions fuera de los parentesis.