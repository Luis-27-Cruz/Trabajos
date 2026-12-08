const prompt = require ('prompt-sync') ({sigint:true});
let alarma = false;
while (alarma === false) {
    texto = prompt("que dijiste: ");
    for (let x = 0; x < texto.length; x++) {
        if (texto[x] === "0" || isNaN (texto[x]) === false) {
            alarma = true;

        }
    }

}
console.log("Has metido un numero o un 0");