
//-----------------------------------------------------------------------------
// Ejercicio 1
const boton = document.querySelectorAll("input[type='button']")[0];
let contador = 0;
const contenedor = document.querySelectorAll("div")[0];
const parrafo = contenedor.querySelector("p");

boton.addEventListener("click", function (event) {
    contador += 1;
    parrafo.textContent = "Contador: " + contador;
    console.log(event.type);
});

//-----------------------------------------------------------------------------
// Ejercicio 2

let tecla = document.querySelector("#tecla-pulsada");
tecla.style.whiteSpace = "pre-line";
document.addEventListener("keydown", function (event) {
    tecla.textContent = "Tecla: " + event.key + "\n" +
        "Codigo: " + event.code + "\n" +
        "Se mantiene pulsada?: " + (event.repeat ? "Si" : "No") + "\n" +
        "¿Composición de texto? (isComposing): " + (event.isComposing ? "Si" : "No") + "\n" +
        "Elemento con que recibe la tecla: " + event.target.tagName;
});
//-----------------------------------------------------------------------------
// Ejercicio 3
