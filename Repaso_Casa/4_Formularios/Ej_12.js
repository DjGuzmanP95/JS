// Ejercicio 12: validación de un formulario sin expresiones regulares.
// El script se carga con "defer", así que el HTML ya existe al ejecutarse.

// 1. Guardamos las referencias a los elementos una sola vez
const formulario = document.querySelector("form");
const dni = formulario.querySelector('input[name="DNI"]');
const nombre = formulario.querySelector('input[name="nombre"]');
const apellidos = formulario.querySelector('input[name="apellidos"]');
const fecha = formulario.querySelector('input[name="fecha"]');
const web = formulario.querySelector('input[name="web"]');
const clave = formulario.querySelector('input[name="pass"]');
const radiosSexo = formulario.querySelectorAll('input[name="sexo"]');
const aficiones = formulario.querySelectorAll('input[name="aficiones"]');
const provincia = formulario.querySelector('select[name="provincia"]');
const permiso = formulario.querySelector('input[name="permiso"]');

// 2. "submit" salta al pulsar Enviar (o Intro). Resetear funciona solo.
formulario.addEventListener("submit", validar);

// Cuenta palabras: quita espacios de los extremos, parte por espacios
// y descarta los trozos vacíos (cuando hay dos espacios seguidos).
function contarPalabras(texto) {
  return texto.trim().split(" ").filter(p => p !== "").length;
}

// Comprobación sencilla de dd/mm/yyyy: tres partes de longitud 2, 2 y 4.
// No comprueba que sean números ni que la fecha exista.
function formatoFecha(texto) {
  const partes = texto.split("/");
  return partes.length === 3 &&
    partes[0].length === 2 &&
    partes[1].length === 2 &&
    partes[2].length === 4;
}

function validar(evento) {
  // Paramos el envío automático: enviaremos nosotros si todo está bien
  evento.preventDefault();

  // Cada error guarda el mensaje y el campo que ha fallado
  const errores = [];
  function error(campo, mensaje) {
    errores.push({ campo: campo, mensaje: mensaje });
  }

  // Quitamos espacios sobrantes (a la contraseña no se le tocan)
  const campos = [dni, nombre, apellidos, fecha, web];
  for (const c of campos) {
    c.value = c.value.trim();
  }

  // Se revisan en el mismo orden que en pantalla, para que errores[0]
  // sea el primer campo erróneo. "else if" da un solo error por campo.
  if (dni.value === "") {
    error(dni, "El DNI está vacío.");
  } else if (dni.value.length !== 9) {
    error(dni, "El DNI debe tener 9 caracteres.");
  }

  if (nombre.value === "") {
    error(nombre, "El nombre está vacío.");
  } else if (contarPalabras(nombre.value) > 2) {
    error(nombre, "El nombre admite como máximo 2 palabras.");
  }

  if (apellidos.value === "") {
    error(apellidos, "Los apellidos están vacíos.");
  } else if (contarPalabras(apellidos.value) > 2) {
    error(apellidos, "Los apellidos admiten como máximo 2 palabras.");
  }

  if (fecha.value === "") {
    error(fecha, "La fecha está vacía.");
  } else if (!formatoFecha(fecha.value)) {
    error(fecha, "La fecha debe tener el formato dd/mm/yyyy.");
  }

  if (web.value === "") {
    error(web, "La web está vacía.");
  } else if (!web.value.startsWith("https://")) {
    error(web, "La web debe empezar por https://");
  }

  if (clave.value === "") {
    error(clave, "La contraseña está vacía.");
  } else if (clave.value.length < 8 || clave.value.length > 12) {
    error(clave, "La contraseña debe tener entre 8 y 12 caracteres.");
  }

  // Radio: al menos uno marcado. "some" devuelve true si alguno cumple.
  // Array.from convierte la NodeList en un array.
  if (!Array.from(radiosSexo).some(r => r.checked)) {
    error(radiosSexo[0], "Selecciona el sexo.");
  }

  // Checkbox: contamos los marcados
  const marcadas = Array.from(aficiones).filter(a => a.checked).length;
  if (marcadas < 3) {
    error(aficiones[0], "Selecciona al menos 3 aficiones.");
  }

  // Lista: la primera opción tiene value="" y significa "sin elegir"
  if (provincia.value === provincia.options[0].value) {
    error(provincia, "Selecciona una provincia.");
  }

  if (!permiso.checked) {
    error(permiso, "Debes permitir el envío de datos.");
  }

  // 3. Si hay errores: un alert con todos y foco al primero
  if (errores.length > 0) {
    alert(errores.map(e => e.mensaje).join("\n"));
    errores[0].campo.focus();
    return;
  }

  // 4. Todo correcto: enlazamos la página de éxito desde JS y enviamos
  formulario.action = "exito.html";
  formulario.submit(); // submit() no vuelve a lanzar el evento "submit"
}
