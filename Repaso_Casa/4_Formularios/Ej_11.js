// Ejercicio 11: la segunda lista depende de la primera
const marca = document.getElementById("marca");
const modelo = document.getElementById("modelo");
const boton = document.getElementById("comprobar");

// Objeto: cada clave coincide con un value de la primera lista
const modelos = {
  Intel: ["HD 3000", "HD 4000", "IRIS 600"],
  AMD: ["RX Series 500", "Vega Series", "RX Series 6000"],
  Nvidia: ["GTX Serie 1000", "GTX Serie 2000", "GTX Serie 3000"]
};

marca.addEventListener("change", rellenar);
boton.addEventListener("click", comprobar);

function rellenar() {
  modelo.length = 0; // vaciamos para no acumular opciones

  if (marca.value === "") {
    return; // opción vacía: la segunda lista se queda sin elementos
  }

  // modelos["AMD"] devuelve el array de esa marca
  modelos[marca.value].forEach(m => modelo.add(new Option(m, m)));

  // Sin preselección, para que el usuario tenga que elegir
  modelo.selectedIndex = -1;
}

function comprobar() {
  // selectedIndex vale -1 cuando no hay nada seleccionado
  if (marca.value !== "" && modelo.selectedIndex !== -1) {
    alert("Las dos listas tienen un valor seleccionado.");
  } else {
    alert("Falta seleccionar un valor en alguna lista.");
  }
}
