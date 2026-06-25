import { getProductosActivos } from "../../services/productoService";
import { getCategoriasActivas } from "../../services/categoriaService";

import {
  addToCart,
  getItemsCount
} from "../../utils/cart";

import {
  getCurrentUser,
  logout
} from "../../utils/auth";

export async function renderHome(): Promise<void> {

  const app =
    document.getElementById("app");

  if (!app) return;

  const usuario =
    getCurrentUser();

  const productos =
    await getProductosActivos();

  const categorias =
    await getCategoriasActivas();

  app.innerHTML = `
    <div class="home-container">

      <header>

        <h1>FoodStore</h1>

        <div>

          <button id="cart-btn">
            🛒 Carrito (${getItemsCount()})
          </button>

          <span>
            ${usuario?.nombre ?? ""}
          </span>

          <button id="logout-btn">
            Cerrar sesión
          </button>

        </div>

      </header>

      <main>

        <h2>Productos</h2>

        <div class="filtros">

          <input
            id="buscar-input"
            type="text"
            placeholder="Buscar producto..."
          >

          <select id="categoria-select">
            <option value="">
              Todas las categorías
            </option>

            ${categorias.map(c => `
              <option value="${c.id}">
                ${c.nombre}
              </option>
            `).join("")}
          </select>

          <select id="orden-select">
            <option value="">
              Ordenar
            </option>

            <option value="az">
              Nombre A-Z
            </option>

            <option value="za">
              Nombre Z-A
            </option>

            <option value="precioAsc">
              Precio menor a mayor
            </option>

            <option value="precioDesc">
              Precio mayor a menor
            </option>
          </select>

        </div>

        <p id="contador-productos"></p>

        <div id="productos-grid"></div>

      </main>

    </div>
  `;

  document
    .getElementById("logout-btn")
    ?.addEventListener(
      "click",
      logout
    );

  document
    .getElementById("cart-btn")
    ?.addEventListener(
      "click",
      () => {

        location.hash =
          "#/cart";

      }
    );

  const buscarInput =
    document.getElementById(
      "buscar-input"
    ) as HTMLInputElement;

  const categoriaSelect =
    document.getElementById(
      "categoria-select"
    ) as HTMLSelectElement;

  const ordenSelect =
    document.getElementById(
      "orden-select"
    ) as HTMLSelectElement;

  const grid =
    document.getElementById(
      "productos-grid"
    );

  const contador =
    document.getElementById(
      "contador-productos"
    );

  if (!grid || !contador) return;

  function renderProductos() {

    let lista =
      [...productos];

    const texto =
      buscarInput.value
        .trim()
        .toLowerCase();

    if (texto) {

      lista =
        lista.filter(
          p =>
            p.nombre
              .toLowerCase()
              .includes(texto)
        );
    }

    const categoriaId =
      Number(
        categoriaSelect.value
      );

    if (categoriaSelect.value) {

      lista =
        lista.filter(
          p =>
            p.categoriaId ===
            categoriaId
        );
    }

    switch (
      ordenSelect.value
    ) {

      case "az":
        lista.sort(
          (a, b) =>
            a.nombre.localeCompare(
              b.nombre
            )
        );
        break;

      case "za":
        lista.sort(
          (a, b) =>
            b.nombre.localeCompare(
              a.nombre
            )
        );
        break;

      case "precioAsc":
        lista.sort(
          (a, b) =>
            a.precio - b.precio
        );
        break;

      case "precioDesc":
        lista.sort(
          (a, b) =>
            b.precio - a.precio
        );
        break;
    }

    contador!.textContent =
      `Productos encontrados: ${lista.length}`;

    grid!.innerHTML = "";

    lista.forEach(
      producto => {

        const card =
          document.createElement(
            "div"
          );

        card.className =
          "producto-card";

        card.innerHTML = `
          <img
            src="${producto.imagen}"
            alt="${producto.nombre}"
            width="200"
          >

          <h3>
            ${producto.nombre}
          </h3>

          <p>
            ${producto.descripcion}
          </p>

          <p>
            Precio:
            $${producto.precio}
          </p>

          <p>
            Stock:
            ${producto.stock}
          </p>

          <p>
            ${
              producto.disponible
                ? "Disponible"
                : "No disponible"
            }
          </p>

          <button
            class="detalle-btn"
          >
            Ver detalle
          </button>

          <button
            class="carrito-btn"
          >
            Agregar al carrito
          </button>
        `;

        card
          .querySelector(
            ".detalle-btn"
          )
          ?.addEventListener(
            "click",
            () => {

              location.hash =
                `#/product/${producto.id}`;

            }
          );

        card
          .querySelector(
            ".carrito-btn"
          )
          ?.addEventListener(
            "click",
            () => {

              addToCart(
                producto
              );

              alert(
                "Producto agregado al carrito"
              );

              renderHome();
            }
          );

        grid!.appendChild(
          card
        );
      }
    );
  }

  buscarInput.addEventListener(
    "input",
    renderProductos
  );

  categoriaSelect.addEventListener(
    "change",
    renderProductos
  );

  ordenSelect.addEventListener(
    "change",
    renderProductos
  );

  renderProductos();
}