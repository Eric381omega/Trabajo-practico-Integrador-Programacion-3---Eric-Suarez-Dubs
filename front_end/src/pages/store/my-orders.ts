import {
  getCurrentUser
} from "../../utils/auth";

import type { Pedido }
from "../../types/Pedido";

export function renderMyOrders(): void {

  const app =
    document.getElementById("app");

  if (!app) return;

  const usuario =
    getCurrentUser();

  if (!usuario) {

    location.hash =
      "#/login";

    return;
  }

  const pedidos: Pedido[] =
    JSON.parse(
      localStorage.getItem(
        "pedidos"
      ) ?? "[]"
    );

const pedidosUsuario =
  pedidos.filter(
    pedido =>
      pedido.usuarioId ===
        usuario.id &&
      !pedido.eliminado
  );

  app.innerHTML = `
    <h1>
      Mis pedidos
    </h1>

    <div id="pedidos">
    </div>

    <br>

    <button id="volver-btn">
      Volver al catálogo
    </button>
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

  const container =
    document.getElementById(
      "pedidos"
    );

  if (!container) return;

  if (
    pedidosUsuario.length === 0
  ) {

    container.innerHTML = `
      <p>
        No tienes pedidos registrados.
      </p>
      `;

    return;
  }

  pedidosUsuario
    .sort(
      (a, b) =>
        b.id - a.id
    )
    .forEach(
      pedido => {

        const div =
          document.createElement(
            "div"
          );

        div.className =
          "pedido-card";

        div.innerHTML = `
          <h3>
            Pedido #${pedido.id}
          </h3>

          <p>
            Fecha:
            ${new Date(
              pedido.fecha
            ).toLocaleString()}
          </p>

          <p>
            Estado:
            ${pedido.estado}
          </p>

          <p>
            Forma de pago:
            ${pedido.formaPago}
          </p>

          <p>
            Total:
            $${pedido.total}
          </p>

          <button
            class="detalle-btn"
          >
            Ver detalle
          </button>

          <div
            class="detalle-pedido"
            style="display:none;"
          >
            <h4>
              Productos
            </h4>

            ${
              pedido.detalles
                .map(
                  detalle => `
                    <p>
                      Producto ID:
                      ${detalle.idProducto}
                      |
                      Cantidad:
                      ${detalle.cantidad}
                      |
                      Subtotal:
                      $${detalle.subtotal}
                    </p>
                  `
                )
                .join("")
            }
          </div>
        `;

        const detalleBtn =
          div.querySelector(
            ".detalle-btn"
          );

        const detalleDiv =
          div.querySelector(
            ".detalle-pedido"
          ) as HTMLDivElement;

        detalleBtn
          ?.addEventListener(
            "click",
            () => {

              detalleDiv.style.display =
                detalleDiv.style.display ===
                "none"
                  ? "block"
                  : "none";

            }
          );

        container.appendChild(
          div
        );
      }
    );
}