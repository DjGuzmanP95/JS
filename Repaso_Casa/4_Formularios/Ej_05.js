// Ejercicio 5: el HTML no tiene id, así que seleccionamos por name y type
const nombre = document.querySelector("input[name='nombre']");
const profesion = document.querySelector("input[name='job']");
const borrar = document.querySelector("input[type='button']");

// "input" salta con cada cambio en el texto (teclear, borrar, pegar)
nombre.addEventListener("input", revisar);
profesion.addEventListener("input", revisar);
borrar.addEventListener("click", vaciar);

// a) El botón queda desactivado si algún campo está vacío.
// La condición ya es true o false, se asigna directamente.
function revisar() {
  borrar.disabled = nombre.value.trim() === "" || profesion.value.trim() === "";
}

// b) confirm() devuelve true con Aceptar y false con Cancelar
function vaciar() {
  if (confirm("¿Seguro que quieres borrar los campos?")) {
    nombre.value = "";
    profesion.value = "";
    revisar(); // cambiar value desde JS no lanza "input": revisamos a mano
  }
}
