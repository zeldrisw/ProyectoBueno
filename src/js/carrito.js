import "../css/style.css";
import "flowbite";

const lista = document.getElementById("lista-carrito");
const totalPagar = document.getElementById("total-compra");

// Traer carrito
let carrito = JSON.parse(localStorage.getItem("carrito-compra")) || [];

// Contador
const actualizarContador = () => {
  const contador = document.getElementById("carrito-techno");
  if (contador) contador.innerText = carrito.length;
};

// Mostrar carrito
const mostrarCarrito = () => {
  lista.innerHTML = "";
  let total = 0;

  if (carrito.length === 0) {
    lista.innerHTML = `<p class="text-center text-gray-400">Tu carrito está vacío 🛒</p>`;
    totalPagar.innerText = "$0.00";
    return;
  }

  carrito.forEach((producto, index) => {
    total += Number(producto.precio);

    lista.innerHTML += `
      <div class="flex justify-between items-center border-b border-amber-900 py-4">
        <p>${producto.nombre}</p>
        <div class="flex items-center gap-4">
          <span class="text-amber-400">$${producto.precio}</span>
          <button data-index="${index}" class="btn-eliminar text-red-500 text-sm">
            Eliminar
          </button>
        </div>
      </div>
    `;
  });

  totalPagar.innerText = `$${total.toFixed(2)}`;
};

mostrarCarrito();
actualizarContador();

// Eliminar producto
lista.addEventListener("click", e => {
  const boton = e.target.closest(".btn-eliminar");
  if (!boton) return;

  const index = boton.dataset.index;
  carrito.splice(index, 1);
  localStorage.setItem("carrito-compra", JSON.stringify(carrito));

  mostrarCarrito();
  actualizarContador();
});

// Vaciar carrito
const btnLimpiar = document.getElementById("btn-limpiar-carrito");
if (btnLimpiar) {
  btnLimpiar.addEventListener("click", () => {
    carrito = [];
    localStorage.removeItem("carrito-compra");
    mostrarCarrito();
    actualizarContador();
  });
}
