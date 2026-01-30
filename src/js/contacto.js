import "../css/style.css";
import "flowbite";

const banner = document.querySelector("#banner");

const cambiarBanner = () => {
  if (banner.innerText.includes("registrarse")) {
    banner.innerText = "Envíos GRATIS en compras mayores a $50 ✨";
    banner.classList.add("text-white");
  } else {
    banner.innerText = "Descuentos de hasta el 20% al registrarse, ¡Regístrate Gratis!";
    banner.classList.remove("text-white");
  }
};

banner.addEventListener("click", cambiarBanner);
setInterval(cambiarBanner, 5000);

// FORMULARIO CONTACTO
const formulario = document.getElementById("formulario-contacto");
const mensajeExito = document.getElementById("mensaje-exito");

formulario.addEventListener("submit", (e) => {
  e.preventDefault(); // evita recargar

  // Mostrar mensaje
  mensajeExito.classList.remove("hidden");

  // Limpiar formulario
  formulario.reset();

  // Ocultar mensaje luego de 4 segundos
  setTimeout(() => {
    mensajeExito.classList.add("hidden");
  }, 4000);
});
