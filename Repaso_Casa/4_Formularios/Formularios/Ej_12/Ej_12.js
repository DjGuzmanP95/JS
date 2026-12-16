function validar() {
  //No entra la validacion de DNI, fecha porque con validacion a mano
  // (sin usar expresiones regulares) es mas complicado.

  let nombre = document.querySelector("input[type='text'][name='nombre']");
  nombre.value = nombre.value.trim();
  console.log(nombre);
  let trozos = nombre.value.split(" ");
  let url = document.querySelector("input[type='text'][name='web']");
  let clave = document.querySelector("input[type='text'][name='pass']");

  //Validacion que esta vacio
  if (nombre.value == "" || nombre.value.length == 0) {
    alert("Error: el campo nombre esta vacio");
    nombre.focus();
    return false;
  }
  //Validacion que este correcto
  if (trozos.length > 2) {
    //revisa la cantidad de palabras, se determina que
    // un nombre no tiene mas de 2 palabras
    alert("Error: el campo nombre no es correcto, maximo 2 palabras.");
    nombre.focus();
    return false;
  }
  //Validacion que la longitud este correcta (clave)
  if (clave.value.length < 8 || clave.value.length > 12) {
    //revisa la cantidad de palabras, se determina que
    // un nombre no tiene mas de 2 palabras
    alert("Error: La contraseña debe tener entre 8 y 12 caracteres.");
    nombre.focus();
    return false;
  }

  /**
   * hacer esto en cada campo, para mejorar esto introducir cada error en un
   * array, si al final el array tiene tamaño distinto a 0, no se envia.
   */
let permiso = ...

if(!permiso.checked){
    alert("Error: Se debe permitir el envio de datos.");
    nombre.focus();
    return false;
}

let aficiones = ...; // se llama un nuevo campo checkbox y se mete en un array

//Nivel de primero
let contador = 0;
let salir = false;
for (let i = 0; i < aficiones.length && !salir; i++) {
    if(aficiones[i].checked){
        contador++;
        if(contador >=3){
            salir = true;
        }
    }    
}
if(contador < 3 ){
alert("Error: Debe seleccionar minimo 3 aficiones.");
    nombre.focus();
    return false;
}
//Nivel de segundo


  /**
   * Despues de que todo este correcto, es decir, sin errores
   * se debe enviar el formulario.
   */

  let radio_sexo = document.querySelectorALL("input[type='radio'][name='sexo']"); // funciona con o sin type = 'radio'
  let radios = radio_sexo.filter((e)=>{if(e>3) return e});

  /** Para una lista desplegable */
let lista = ... ;

if(lista.selectedIndex==0){
    alert("Error: Debe seleccionar minimo 1 opcion.");
    nombre.focus();
    return false;
};
}
