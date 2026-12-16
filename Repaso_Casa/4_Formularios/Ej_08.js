// Ejercicio 8: publicar el texto en un div (apartados a, b y c)
const texto = document.getElementById("texto");
const boton = document.getElementById("publicar");

// c) Máximo 100 caracteres. "input" cubre también el texto pegado.
// slice(0, 100) se queda con los caracteres del 0 al 99.
texto.addEventListener("input", function () {
  if (texto.value.length > 100) {
    texto.value = texto.value.slice(0, 100);
  }
});

boton.addEventListener("click", publicar);

function publicar() {
  if (texto.value.trim() === "") {
    return; // no publicamos cajas vacías
  }
  // a) Creamos el elemento en memoria
  const div = document.createElement("div");
  // b) Solo los 50 primeros. textContent no interpreta etiquetas HTML.
  div.textContent = texto.value.slice(0, 50);

  // Maquetado desde JS, sin tocar el HTML
  div.style.border = "2px solid steelblue";
  div.style.borderRadius = "8px";
  div.style.padding = "12px";
  div.style.marginTop = "10px";
  div.style.backgroundColor = "aliceblue";
  div.style.color = "black";
  div.style.maxWidth = "400px";
  div.style.overflowWrap = "anywhere"; // parte palabras muy largas

  // Hasta aquí no se ve: hay que insertarlo en la página
  document.body.appendChild(div);
}
