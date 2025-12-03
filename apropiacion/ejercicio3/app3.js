import ls from 'prompt-sync';
const consola = ls();

let visitas = parseFloat(100);
let dia = parseFloat(25);
let menos = parseFloat(10);

console.log("contador: "+ visitas);
console.log("recibe un adicional de "+dia+" visitas: "+ (visitas+=dia));
console.log("pierde "+menos+ " por error de registro: "+ (visitas-=menos));
console.log("se duplican las visitas finalmente: "+ (visitas*=2));
console.log("VALOR FINAL DEL CONTADOR: "+visitas);





