import { getProductoById }
from "../../services/productoService";

import {
  addToCart
} from "../../utils/cart";

export async function renderProductDetail(
  id: number
): Promise<void> {

  const app =
    document.getElementById("app");

  if (!app) return;

  const producto =
    await getProductoById(id);

  if (!producto) {

    app.innerHTML = `
      <h1>
        Producto no encontrado
      </h1>

      <a href="#/home">
        Volver
      </a>
    `;

    return;
  }

  const disponible =
    producto.disponible &&
    producto.stock > 0;

  app.innerHTML = `
    <div>

      <button id="volver-btn">
        ← Volver
      </button>

      <h1>
        ${producto.nombre}
      </h1>

      <img
        src="${producto.imagen}"
        alt="${producto.nombre}"
        width="300"
      >

      <p>
        ${producto.descripcion}
      </p>

      <h2>
        $${producto.precio}
      </h2>

      <p>
        Stock:
        ${producto.stock}
      </p>

      <p>
        Estado:
        ${
          disponible
            ? "Disponible"
            : "No disponible"
        }
      </p>

      <label>
        Cantidad:
      </label>

      <input
        id="cantidad-input"
        type="number"
        min="1"
        max="${producto.stock}"
        value="1"
      >

      <br><br>

      <button
        id="agregar-btn"
        ${
          !disponible
            ? "disabled"
            : ""
        }
      >
        Agregar al carrito
      </button>

    </div>
  `;

  document
    .getElementById(
      "volver-btn"
    )
    ?.addEventListener(
      "click",
      () => {

        location.hash =
          "#/home";

      }
    );

  document
    .getElementById(
      "agregar-btn"
    )
    ?.addEventListener(
      "click",
      () => {

        const cantidad =
          Number(
            (
              document.getElementById(
                "cantidad-input"
              ) as HTMLInputElement
            ).value
          );

        if (
          cantidad <= 0
        ) {

          alert(
            "Cantidad inválida"
          );

          return;
        }

        if (
          cantidad >
          producto.stock
        ) {

          alert(
            "No hay suficiente stock"
          );

          return;
        }

        addToCart(
          producto,
          cantidad
        );

        alert(
          "Producto agregado al carrito"
        );

      }
    );
}