// Ejercicio 10: validar un DNI (8 números y 1 letra) al perder el foco
const dni = document.getElementById("dni");

// Creamos desde JS el párrafo donde mostrar el resultado
const aviso = document.createElement("p");
document.body.appendChild(aviso);

// "blur" salta al salir del campo (tabulador o clic fuera)
dni.addEventListener("blur", validarDni);

// true si todos los caracteres son dígitos
function soloDigitos(texto) {
  for (const caracter of texto) {
    if (!"0123456789".includes(caracter)) {
      return false;
    }
  }
  return true;
}

function mostrar(mensaje, color) {
  aviso.textContent = mensaje;
  aviso.style.color = color;
}

function validarDni() {
  const valor = dni.value.trim().toUpperCase();

  if (valor.length !== 9) {
    mostrar("El DNI debe tener 9 caracteres.", "red");
    return;
  }

  const numero = valor.slice(0, 8); // los 8 primeros
  const letra = valor.charAt(8);    // el noveno

  if (!soloDigitos(numero)) {
    mostrar("Los 8 primeros caracteres deben ser números.", "red");
    return;
  }

  // La letra correcta es la que ocupa la posición (numero % 23)
  const letras = "TRWAGMYFPDXBNJZSQVHLCKE";
  const correcta = letras.charAt(Number(numero) % 23);

  if (letra !== correcta) {
    mostrar("La letra no es correcta.", "red");
    return;
  }

  mostrar("DNI correcto.", "green");
}
