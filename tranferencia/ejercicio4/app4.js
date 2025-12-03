import ls from 'prompt-sync';
const consola = ls();

const n1 = parseFloat(4.5);
const n2 = parseFloat(3.8);
const n3 = parseFloat(2.9);
const n4 = parseFloat(4.0);

const suma = n1+n2+n3+n4
const promedio = suma/4;
const rta = (n1+n2)*(n3+n4)/2;

console.log("notas: "+n1+" "+n2+" "+n3+" "+n4);
console.log("suma: "+suma);
console.log("promedio: "+promedio);
console.log("respuesta operación: "+rta);