import {
  getCart,
  removeFromCart,
  getSubtotal,
  increaseQuantity,
  decreaseQuantity
} from "../../utils/cart";

export function renderCart(): void {

  const subtotal =
  getSubtotal();

const envio =
  subtotal > 0 ? 1500 : 0;

const total =
  subtotal + envio;

  const app =
    document.getElementById("app");

  if (!app) return;

  const cart =
    getCart();

  app.innerHTML = `
  <h1>Carrito</h1>

  <div id="cart-items"></div>

  <hr>

  <h3>
    Subtotal: $${subtotal}
  </h3>

  <h3>
    Envío: $${envio}
  </h3>

  <h2>
    Total: $${total}
  </h2>

  <button id="checkout-btn">
    Finalizar compra
  </button>

  <button id="volver-btn">
    Seguir comprando
  </button>
`;

  const container =
    document.getElementById("cart-items");

  if (!container) return;

  if (cart.length === 0) {

    container.innerHTML =
      "<p>El carrito está vacío</p>";

    return;
  }

  cart.forEach(item => {

    const div =
      document.createElement("div");

    const subtotalProducto =
  item.producto.precio *
  item.cantidad;

div.innerHTML = `
  <h3>
    ${item.producto.nombre}
  </h3>

  <p>
    Precio unitario:
    $${item.producto.precio}
  </p>

  <p>
    Cantidad:
    ${item.cantidad}
  </p>

  <p>
    Subtotal:
    $${subtotalProducto}
  </p>

  <button class="menos-btn">
    -
  </button>

  <button class="mas-btn">
    +
  </button>

  <button class="eliminar-btn">
    Eliminar
  </button>
`;

div.querySelector(".mas-btn")
?.addEventListener(
  "click",
  () => {

    increaseQuantity(
      item.producto.id
    );

    renderCart();
  }
);

div.querySelector(".menos-btn")
?.addEventListener(
  "click",
  () => {

    decreaseQuantity(
      item.producto.id
    );

    renderCart();
  }
);

div.querySelector(".eliminar-btn")
?.addEventListener(
  "click",
  () => {

    removeFromCart(
      item.producto.id
    );

    renderCart();
  }
);

    container.appendChild(div);
  });

  document
    .getElementById("checkout-btn")
    ?.addEventListener(
      "click",
      () => {

        location.hash =
          "#/checkout";

      }
    );

  document
    .getElementById("volver-btn")
    ?.addEventListener(
      "click",
      () => {

        location.hash =
          "#/home";

      }
    );
}