import type { Producto }
from "../../types/Producto";

import {
  getProductos
} from "../../services/productoService";

export async function renderProducts():
Promise<void> {

  const app =
    document.getElementById("app");

  if (!app) return;

  if (
    !localStorage.getItem(
      "productos"
    )
  ) {

    const productosJson =
      await getProductos();

    localStorage.setItem(
      "productos",
      JSON.stringify(
        productosJson
      )
    );
  }

  let productos: Producto[] =
    JSON.parse(
      localStorage.getItem(
        "productos"
      ) ?? "[]"
    );

  app.innerHTML = `
    <h1>
      Productos
    </h1>

    <button id="nuevo-producto-btn">
      Nuevo Producto
    </button>

    <br><br>

    <div id="productos-admin">
    </div>

    <br>

    <a href="#/admin/dashboard">
      Volver al panel
    </a>
  `;

  const container =
    document.getElementById(
      "productos-admin"
    );

  if (!container) return;

  function guardarProductos() {

    localStorage.setItem(
      "productos",
      JSON.stringify(
        productos
      )
    );
  }

  function renderLista() {

    container!.innerHTML = "";

    productos
      .filter(
        producto =>
          !producto.eliminado
      )
      .forEach(
        producto => {

          const div =
            document.createElement(
              "div"
            );

          div.innerHTML = `
            <h3>
              ${producto.nombre}
            </h3>

            <p>
              Categoría:
              ${producto.categoriaId}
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

            <button class="editar-btn">
              Editar
            </button>

            <button class="eliminar-btn">
              Eliminar
            </button>

            <hr>
          `;

          div
            .querySelector(
              ".editar-btn"
            )
            ?.addEventListener(
              "click",
              () => {

                const nombre =
                  prompt(
                    "Nombre",
                    producto.nombre
                  );

                if (!nombre)
                  return;

                const descripcion =
                  prompt(
                    "Descripción",
                    producto.descripcion
                  ) ?? "";

                const precio =
                  Number(
                    prompt(
                      "Precio",
                      String(
                        producto.precio
                      )
                    )
                  );

                const stock =
                  Number(
                    prompt(
                      "Stock",
                      String(
                        producto.stock
                      )
                    )
                  );

                const imagen =
                  prompt(
                    "Imagen URL",
                    producto.imagen
                  ) ?? "";

                producto.nombre =
                  nombre;

                producto.descripcion =
                  descripcion;

                producto.precio =
                  precio;

                producto.stock =
                  stock;

                producto.imagen =
                  imagen;

                guardarProductos();

                renderLista();
              }
            );

          div
            .querySelector(
              ".eliminar-btn"
            )
            ?.addEventListener(
              "click",
              () => {

                const confirmar =
                  confirm(
                    "¿Eliminar producto?"
                  );

                if (!confirmar)
                  return;

                producto.eliminado =
                  true;

                guardarProductos();

                renderLista();
              }
            );

          container!.appendChild(
            div
          );
        }
      );
  }

  document
    .getElementById(
      "nuevo-producto-btn"
    )
    ?.addEventListener(
      "click",
      () => {

        const nombre =
          prompt(
            "Nombre del producto"
          );

        if (!nombre)
          return;

        const descripcion =
          prompt(
            "Descripción"
          ) ?? "";

        const precio =
          Number(
            prompt(
              "Precio"
            )
          );

        const stock =
          Number(
            prompt(
              "Stock"
            )
          );

        const imagen =
          prompt(
            "URL de la imagen"
          ) ?? "";

        const categorias =
          JSON.parse(
            localStorage.getItem(
              "categorias"
            ) ?? "[]"
          ).filter(
            (c: any) =>
              !c.eliminado
          );

        if (
          categorias.length === 0
        ) {

          alert(
            "Debe crear una categoría primero"
          );

          return;
        }

        const opciones =
          categorias
            .map(
              (c: any) =>
                `${c.id} - ${c.nombre}`
            )
            .join("\n");

        const categoriaId =
          Number(
            prompt(
              `Seleccione el ID de la categoría:\n\n${opciones}`
            )
          );

        const categoriaExiste =
          categorias.some(
            (c: any) =>
              c.id === categoriaId
          );

        if (!categoriaExiste) {

          alert(
            "Categoría inválida"
          );

          return;
        }

        const nuevoProducto:
          Producto = {

          id: Date.now(),

          nombre,

          descripcion,

          precio,

          stock,

          imagen,

          disponible:
            true,

          eliminado:
            false,

          categoriaId
        };

        productos.push(
          nuevoProducto
        );

        guardarProductos();

        renderLista();
      }
    );

  renderLista();
}