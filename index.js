const prompt=require("prompt-sync")();
let planet=parseFloat(prompt("Planeta?"));

switch(planet){
    case 1:
        console.log("Mercurio");
    break;
    case 2:
        console.log("Venus");
    break;
    case 3:
        console.log("Tierra");
    break;
    case 4:
        console.log("Marte");
    break;
    case 5:
        console.log("Jupiter");
    break;
    case 6:
        console.log("Saturno");
    break;
    case 7:
        console.log("Urano");
    break;
    case 8:
        console.log("Neptuno");
    break;
    default:
        console.log("Planeta no valido");
}
