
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

const section_container = document.querySelector("article section");
section_container.addEventListener("click", function (event) {
    section_container.style.backgroundColor = "red";
});

const parrafo_section = document.querySelector("section>p");
parrafo_section.addEventListener("click", function (event) {
    parrafo_section.style.width = "200px";
});

const enlace_parrafo = document.querySelector("p > a");
enlace_parrafo.addEventListener("click",function(event){
    event.preventDefault();
    let confirma = confirm("Quieres ir al repositorio? ");
    if(confirma){
        window.location.href = enlace_parrafo.href;
    }
});


