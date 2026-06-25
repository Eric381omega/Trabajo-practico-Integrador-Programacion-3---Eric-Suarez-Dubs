import {
  getCurrentUser,
  logout
} from "../utils/auth";

export function navbar(): HTMLElement {

  const nav =
    document.createElement("nav");

  const usuario =
    getCurrentUser();

  nav.innerHTML = `
    <h2>FoodStore</h2>

    <div>
      <a href="#/home">
        Inicio
      </a>

      <a href="#/cart">
        Carrito
      </a>

      <a href="#/my-orders">
        Mis pedidos
      </a>

      <span>
        ${usuario?.nombre ?? ""}
      </span>

      <button id="logout-btn">
        Salir
      </button>
    </div>
  `;

  nav
    .querySelector("#logout-btn")
    ?.addEventListener(
      "click",
      logout
    );

  return nav;
}