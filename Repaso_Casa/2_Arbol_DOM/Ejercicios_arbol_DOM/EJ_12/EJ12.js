let pos = 0;
const caja = document.querySelector("#caja");
const boton = document.querySelector("#boton");
function izquierda() {  
  pos -= 5;
  document.querySelector("#caja").style.left = pos + "px";
}

caja.addEventListener("mouseenter", function() {
  movimiento = setInterval(function() {
    pos += 5;
    caja.style.left = pos + "px";
  }, 10);
});

caja.addEventListener("mouseleave", function() {
  clearInterval(movimiento);
});

function centrar() {
  pos = 0;
  document.querySelector("#caja").style.left = pos + "px";
}

