import '../css/style.css'; 
import 'flowbite'; 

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
