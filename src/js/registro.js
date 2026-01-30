import "../css/style.css";
import "flowbite";

const banner = document.querySelector("#banner");

// CAMBIAR TEXTO DEL BANNER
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

const formulario = document.getElementById("formulario");
const nombre = document.getElementById("username");
const email = document.getElementById("email");
const telefono = document.getElementById("telefono");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// PATRONES
const patrones = {
  nombre: /^[a-zA-ZÀ-ÿ\s]{3,40}$/,
  email: /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
  telefono: /^[0-9]{7,15}$/,
  password: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/
};

// MOSTRAR / OCULTAR ERROR
const mostrarError = (input, id) => {
  document.getElementById(id).classList.remove("hidden");
  input.classList.add("border-red-500");
};

const ocultarError = (input, id) => {
  document.getElementById(id).classList.add("hidden");
  input.classList.remove("border-red-500");
};

// VALIDACIÓN EN TIEMPO REAL
nombre.addEventListener("input", () => {
  /^[a-zA-ZÀ-ÿ\s]*$/.test(nombre.value)
    ? ocultarError(nombre, "error-username")
    : mostrarError(nombre, "error-username");
});

telefono.addEventListener("input", () => {
  /^[0-9]*$/.test(telefono.value)
    ? ocultarError(telefono, "error-telefono")
    : mostrarError(telefono, "error-telefono");
});

email.addEventListener("input", () => {
  /^[a-zA-Z0-9@._+-]*$/.test(email.value)
    ? ocultarError(email, "error-email")
    : mostrarError(email, "error-email");
});

password.addEventListener("input", () => {
  /^[A-Za-z0-9]*$/.test(password.value)
    ? ocultarError(password, "error-password")
    : mostrarError(password, "error-password");
});

confirmPassword.addEventListener("input", () => {
  confirmPassword.value === password.value
    ? ocultarError(confirmPassword, "error-confirmPassword")
    : mostrarError(confirmPassword, "error-confirmPassword");
});

// VALIDACIÓN FINAL
formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  let valido = true;

  if (!patrones.nombre.test(nombre.value)) valido = false;
  if (!patrones.email.test(email.value)) valido = false;
  if (!patrones.telefono.test(telefono.value)) valido = false;
  if (!patrones.password.test(password.value)) valido = false;
  if (confirmPassword.value !== password.value) valido = false;

  if (!valido) return;

  alert("Registro exitoso en Gold Jewel");
  formulario.reset();
});
