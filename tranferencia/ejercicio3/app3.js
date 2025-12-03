import ls from 'prompt-sync';
const consola = ls();

const piezasHora = parseInt(250);
const limitePiezasCaja = parseInt(12);
let cajas8Horas = 0; 
let cantidadCajasLlenas = 0;
let piezasSueltas = 0;

cajas8Horas += piezasHora*8;
cantidadCajasLlenas += cajas8Horas/limitePiezasCaja;
piezasSueltas += cajas8Horas%limitePiezasCaja;


console.log("piezas por hora: "+piezasHora);
console.log("piezas en ocho horas: "+cajas8Horas);
console.log("el total de cajas llenas con doce piezas es de: "+cantidadCajasLlenas);
console.log("piezas sueltas: "+piezasSueltas);


