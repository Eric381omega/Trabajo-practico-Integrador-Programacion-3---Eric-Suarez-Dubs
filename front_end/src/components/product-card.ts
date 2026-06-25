import type { Producto } from "../types/Producto";

export function productCard(
  producto: Producto
): HTMLDivElement {

  const card =
    document.createElement("div");

  card.className =
    "product-card";

  card.innerHTML = `
    <img
      src="${producto.imagen}"
      alt="${producto.nombre}"
      width="180"
    >

    <h3>
      ${producto.nombre}
    </h3>

    <p>
      ${producto.descripcion}
    </p>

    <p>
      $${producto.precio}
    </p>

    <button class="detail-btn">
      Ver detalle
    </button>
  `;

  card
    .querySelector(".detail-btn")
    ?.addEventListener(
      "click",
      () => {
        location.hash =
          `#/product/${producto.id}`;
      }
    );

  return card;
}