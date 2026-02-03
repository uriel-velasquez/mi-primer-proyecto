let boton = document.getElementById("btn");
let mensaje = document.getElementById("mensaje");

let estado = true;

boton.addEventListener("click", function () {
  if (estado) {
    mensaje.innerText = "Estoy aprendiendo programación 💻";
  } else {
    mensaje.innerText = "JavaScript es increíble 🚀";
  }

  estado = !estado;
});
