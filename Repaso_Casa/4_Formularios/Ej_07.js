// Ejercicio 7: añadir o quitar países de una lista según los checkbox
const casillas = document.querySelectorAll("input[type='checkbox']");
const lista = document.getElementById("paises");

// El mismo manejador para todas las casillas
casillas.forEach(casilla => casilla.addEventListener("change", actualizar));

function actualizar(evento) {
  // evento.target es la casilla que acaba de cambiar
  const casilla = evento.target;

  if (casilla.checked) {
    // El texto visible es el del <label> que envuelve a la casilla
    const pais = casilla.parentElement.textContent.trim();
    // new Option(texto, valor) crea un <option>
    lista.add(new Option(pais, casilla.value));
  } else {
    // Buscamos la opción con el mismo value y la eliminamos
    const opcion = lista.querySelector("option[value='" + casilla.value + "']");
    if (opcion) {
      opcion.remove();
    }
  }
}
