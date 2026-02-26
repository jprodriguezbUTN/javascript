const prompt=require("prompt-sync")();
let VentasA=parseInt(prompt("ingrese la VentasA"));
let VentasB=parseInt(prompt("ingrese la VentasB"));
let VentasC=parseInt(prompt("ingrese la VentasC"));
let totaldia=VentasA+VentasB+VentasC;
let PorcientoVentasA=totaldia*VentasA/100;
let PorcientoVentasB=totaldia*VentasB/100;
let PorcientoVentasC=totaldia*VentasC/100;
console.log("El porciento de las ventas de A es de ",PorcientoVentasA);
console.log("El porciento de las ventas de B es de  ",PorcientoVentasB);
console.log("El porciento de las ventas de C es de ",PorcientoVentasC);

