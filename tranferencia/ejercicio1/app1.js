import ls from 'prompt-sync';
const consola = ls();

const transporte = parseFloat(120000);
const alojamiento = parseFloat(120000);
const alimentación = parseFloat(120000);
const abonoPersona = parseFloat(130000);

const sumaGastos = (transporte+alojamiento)+alimentación;
const partePersona = sumaGastos/4;
const abonoPersonas = abonoPersona*4;

let sobrante = abonoPersonas - sumaGastos;
let total = sobrante + sumaGastos;  

console.log("suma gastos: "+sumaGastos);
console.log("cada persona paga: "+partePersona);
console.log("el total es: "+total);
console.log("el sobrante es: "+sobrante);


