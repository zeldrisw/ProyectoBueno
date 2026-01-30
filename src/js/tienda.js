import "../css/style.css";
import "flowbite";

const botones = document.querySelectorAll(".btn-agregar");

// Traer carrito del localStorage
let carrito = JSON.parse(localStorage.getItem("carrito-compra")) || [];

// Actualizar contador
const actualizarContador = () => {
  const contador = document.getElementById("carrito-techno");
  if (contador) contador.innerText = carrito.length;
};

actualizarContador();

// Agregar producto
botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const producto = {
      nombre: boton.dataset.nombre,
      precio: boton.dataset.precio
    };

    carrito.push(producto);
    localStorage.setItem("carrito-compra", JSON.stringify(carrito));
    actualizarContador();
  });
});
