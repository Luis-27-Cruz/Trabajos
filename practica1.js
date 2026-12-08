const prompt = require ('prompt-sync') ({sigint:true});
let coloresoriginal = ["verde" , "rojo", "azul"];
function listacolores (colores) {
    let totalletras = 0;
    console.log(coloresoriginal);
    let coloresinverso = [];
    for (let i = colores.length - 1; i >= 0 ; i--) {
           coloresinverso.push(colores[i]);

    }
    for (let i = 0; i < colores.length; i++){
        totalletras = totalletras + colores[i].length;
    }
     
console.log("El array invertido es: " + coloresinverso);
console.log ("la longitud del array es: " + totalletras);


}
listacolores(coloresoriginal);