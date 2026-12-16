// ===== PASO 1: seleccionar los elementos =====
const formulario = document.querySelector("form");
const nombre = formulario.querySelector("input[name='nombre']");
const apellidos = formulario.querySelector("input[name='apellidos']");
const usuario = formulario.querySelector("input[name='usuario']");
const email = formulario.querySelector("input[name='email']");
const clave = formulario.querySelector("input[name='pass']");
const turnos = formulario.querySelectorAll("input[name='turno']");   // varios: All
const areas = formulario.querySelector("select[name='area']");
const curso = formulario.querySelector("select[name='curso']");
const extras = formulario.querySelectorAll("input[name='extra']");   // varios: All
const resumen = formulario.querySelector("textarea[name='resumen']");
const comentario = formulario.querySelector("textarea[name='comentario']");
const borrar = formulario.querySelector("input[type='button']");

// ===== PASO 2: estado inicial =====
resumen.readOnly = true;   // no se puede escribir en él
borrar.disabled = true;    // botón desactivado

// ===== PASOS 3 y 4: usuario automático y botón Borrar =====
// "input" salta cada vez que cambia el texto
nombre.addEventListener("input", generarUsuario);
apellidos.addEventListener("input", generarUsuario);

function limpiar(texto) {
  const minusculas = texto.toLowerCase();
  const trozos = minusculas.split(" ");   // "lopez ruiz" -> ["lopez", "ruiz"]
  const unido = trozos.join("");          // -> "lopezruiz"
  return unido;
}

function generarUsuario() {
  if (nombre.value.trim() === "" && apellidos.value.trim() === "") {
    usuario.value = "";                   // así no queda un punto suelto
  } else {
    usuario.value = limpiar(nombre.value) + "." + limpiar(apellidos.value);
  }
  actualizarBorrar();
}

function actualizarBorrar() {
  if (nombre.value.trim() === "" && apellidos.value.trim() === "") {
    borrar.disabled = true;
  } else {
    borrar.disabled = false;
  }
}

borrar.addEventListener("click", borrarTodo);

function borrarTodo() {
  const acepta = confirm("¿Seguro que quieres borrar todo?");  // true o false
  if (acepta === true) {
    formulario.reset();        // restaura textos y marcas
    // reset() no deshace lo que hemos creado o cambiado desde JS:
    curso.length = 0;          // vacía la lista de cursos
    email.style.borderColor = "";
    actualizarContador();
    quitarTarjeta();
    actualizarBorrar();
  }
}

// ===== PASO 5: lista de cursos según el área =====
const datos_curso = {
  web: ["HTML", "CSS", "JavaScript"],
  datos: ["SQL", "Python"]
};

areas.addEventListener("change", actualizarCurso);

function actualizarCurso() {
  curso.length = 0;                       // quitamos los cursos anteriores
  if (areas.value === "") {
    return;                               // no se ha elegido área
  }
  const lista = datos_curso[areas.value]; // el array del área elegida
  for (let i = 0; i < lista.length; i++) {
    const opcion = new Option(lista[i], lista[i]);  // (texto, value)
    curso.add(opcion);
  }
}

// ===== PASO 6: extras marcados en el resumen =====
for (let i = 0; i < extras.length; i++) {
  extras[i].addEventListener("change", actualizarResumen);
}

// Devuelve un array con los value de los extras marcados
function extrasMarcados() {
  const marcados = [];
  for (let i = 0; i < extras.length; i++) {
    if (extras[i].checked) {
      marcados.push(extras[i].value);     // push añade al final del array
    }
  }
  return marcados;
}

function actualizarResumen() {
  resumen.value = extrasMarcados().join(", ");
}

// ===== PASO 7: máximo 80 caracteres y contador =====
const contador = document.createElement("p");  // creamos un párrafo
comentario.after(contador);                    // lo ponemos tras el textarea
comentario.addEventListener("input", actualizarContador);

function actualizarContador() {
  if (comentario.value.length > 80) {
    comentario.value = comentario.value.slice(0, 80);  // los 80 primeros
  }
  const quedan = 80 - comentario.value.length;
  contador.textContent = "Quedan " + quedan + " caracteres";
}

actualizarContador();   // para que se vea desde el principio

// ===== PASO 8: validar el email al salir del campo =====
function emailValido(texto) {
  const partes = texto.split("@");  // "a@b.com" -> ["a", "b.com"]
  if (partes.length !== 2) {
    return false;                   // no hay @ o hay más de una
  }
  const antes = partes[0];
  const dominio = partes[1];
  if (antes === "") {
    return false;
  }
  if (!dominio.includes(".")) {
    return false;
  }
  if (dominio.startsWith(".") || dominio.endsWith(".")) {
    return false;
  }
  return true;                      // ha pasado todas las pruebas
}

email.addEventListener("blur", comprobarEmail);  // blur = perder el foco

function comprobarEmail() {
  if (emailValido(email.value.trim())) {
    email.style.borderColor = "green";
  } else {
    email.style.borderColor = "red";
  }
}

// ===== PASO 9: validar al enviar =====
function contarPalabras(texto) {
  const trozos = texto.trim().split(" ");
  let total = 0;
  for (let i = 0; i < trozos.length; i++) {
    if (trozos[i] !== "") {   // los espacios dobles dejan trozos vacíos
      total++;
    }
  }
  return total;
}

function tieneNumero(texto) {
  for (let i = 0; i < texto.length; i++) {
    if ("0123456789".includes(texto[i])) {
      return true;
    }
  }
  return false;
}

function hayTurno() {
  for (let i = 0; i < turnos.length; i++) {
    if (turnos[i].checked) {
      return true;
    }
  }
  return false;
}

formulario.addEventListener("submit", enviar);

function enviar(evento) {
  evento.preventDefault();   // el formulario no se envía ni recarga la página

  const mensajes = [];       // textos de error
  const campos = [];         // campo de cada error, en la misma posición

  const palabrasNombre = contarPalabras(nombre.value);
  if (palabrasNombre < 1 || palabrasNombre > 2) {
    mensajes.push("El nombre debe tener 1 o 2 palabras.");
    campos.push(nombre);
  }

  const palabrasApellidos = contarPalabras(apellidos.value);
  if (palabrasApellidos < 1 || palabrasApellidos > 2) {
    mensajes.push("Los apellidos deben tener 1 o 2 palabras.");
    campos.push(apellidos);
  }

  if (!emailValido(email.value.trim())) {
    mensajes.push("El email no es válido.");
    campos.push(email);
  }

  if (clave.value.length < 8 || clave.value.length > 12 || !tieneNumero(clave.value)) {
    mensajes.push("La contraseña debe tener de 8 a 12 caracteres y un número.");
    campos.push(clave);
  }

  if (!hayTurno()) {
    mensajes.push("Elige un turno.");
    campos.push(turnos[0]);
  }

  if (areas.value === "") {
    mensajes.push("Elige un área.");
    campos.push(areas);
  }

  if (curso.value === "") {
    mensajes.push("Elige un curso.");
    campos.push(curso);
  }

  if (extrasMarcados().length === 0) {
    mensajes.push("Marca al menos un extra.");
    campos.push(extras[0]);
  }

  if (mensajes.length > 0) {
    quitarTarjeta();
    alert(mensajes.join("\n"));  // \n = salto de línea
    campos[0].focus();           // foco al primer campo erróneo
    return;                      // salimos: no se crea el div
  }

  crearTarjeta();
  alert("Inscripción correcta");
}

// ===== PASO 10: el div con los datos =====
let tarjeta = null;   // aquí guardamos el div creado (al principio no hay)

function quitarTarjeta() {
  if (tarjeta !== null) {
    tarjeta.remove();
    tarjeta = null;
  }
}

function turnoElegido() {
  for (let i = 0; i < turnos.length; i++) {
    if (turnos[i].checked) {
      return turnos[i].value;
    }
  }
  return "";
}

function crearTarjeta() {
  quitarTarjeta();   // evita que haya dos div

  tarjeta = document.createElement("div");
  tarjeta.textContent = "Nombre: " + nombre.value + " | Curso: " + curso.value + " | Turno: " + turnoElegido();
  tarjeta.style.border = "2px solid green";
  tarjeta.style.padding = "10px";
  tarjeta.style.marginTop = "10px";

  document.body.appendChild(tarjeta);   // lo mostramos al final de la página
}