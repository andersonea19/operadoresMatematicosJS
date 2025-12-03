import ls from 'prompt-sync';
const consola = ls();

const sRegistrados = parseFloat(7200);

const minutos = sRegistrados/60;
const horas = minutos/60;
const dias = horas/24;

console.log("segundos: "+sRegistrados);
console.log("minutos: "+minutos);
console.log("horas: "+horas);
console.log("dias: "+dias);