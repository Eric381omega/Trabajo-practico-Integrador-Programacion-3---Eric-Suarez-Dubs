import type { Pedido } from "../../types/Pedido";
import { Estado } from "../../types/Estado";

export function renderOrders(): void {

  const app =
    document.getElementById("app");

  if (!app) return;

  app.innerHTML = `
    <h1>Pedidos</h1>

    <label>
      Filtrar por estado:
    </label>

    <select id="estado-filter">
      <option value="">
        Todos
      </option>

      <option value="PENDIENTE">
        PENDIENTE
      </option>

      <option value="CONFIRMADO">
        CONFIRMADO
      </option>

      <option value="TERMINADO">
        TERMINADO
      </option>

      <option value="CANCELADO">
        CANCELADO
      </option>
    </select>

    <hr>

    <div id="orders-list"></div>

    <a href="#/admin/dashboard">
      Volver al panel
    </a>

  `;

  renderLista();

  document
    .getElementById(
      "estado-filter"
    )
    ?.addEventListener(
      "change",
      renderLista
    );
}

function obtenerPedidos():
Pedido[] {

  return JSON.parse(
    localStorage.getItem(
      "pedidos"
    ) ?? "[]"
  );
}

function guardarPedidos(
  pedidos: Pedido[]
): void {

  localStorage.setItem(
    "pedidos",
    JSON.stringify(
      pedidos
    )
  );
}

function renderLista():
void {

  const container =
    document.getElementById(
      "orders-list"
    );

  if (!container) return;

  const filtro =
    (
      document.getElementById(
        "estado-filter"
      ) as HTMLSelectElement
    )?.value;

  let pedidos =
    obtenerPedidos()
      .filter(
        p => !p.eliminado
      );

  if (filtro) {

    pedidos =
      pedidos.filter(
        p =>
          p.estado === filtro
      );
  }

  container.innerHTML = "";

  pedidos.forEach(
    pedido => {

      const div =
        document.createElement(
          "div"
        );

      div.innerHTML = `
        <h3>
          Pedido #${pedido.id}
        </h3>

        <p>
          Usuario:
          ${pedido.usuarioId}
        </p>

        <p>
          Fecha:
          ${pedido.fecha}
        </p>

        <p>
          Forma de pago:
          ${pedido.formaPago}
        </p>

        <p>
          Estado:
          ${pedido.estado}
        </p>

        <p>
          Total:
          $${pedido.total}
        </p>

        <button
          class="estado-btn"
          data-id="${pedido.id}"
        >
          Cambiar Estado
        </button>

        <hr>
      `;

      container.appendChild(
        div
      );
    }
  );

  document
    .querySelectorAll(
      ".estado-btn"
    )
    .forEach(
      btn => {

        btn.addEventListener(
          "click",
          () => {

            const id =
              Number(
                (
                  btn as HTMLElement
                ).dataset.id
              );

            cambiarEstado(
              id
            );
          }
        );
      }
    );
}

function cambiarEstado(
  id: number
): void {

  const pedidos =
    obtenerPedidos();

  const pedido =
    pedidos.find(
      p => p.id === id
    );

  if (!pedido) return;

  const nuevoEstado =
    prompt(
      "Nuevo estado:\nPENDIENTE\nCONFIRMADO\nTERMINADO\nCANCELADO",
      pedido.estado
    );

  if (
    !nuevoEstado
  ) {
    return;
  }

  const estadosValidos =
    Object.values(
      Estado
    );

  if (
    !estadosValidos.includes(
      nuevoEstado as Estado
    )
  ) {

    alert(
      "Estado inválido"
    );

    return;
  }

  pedido.estado =
    nuevoEstado as Estado;

  guardarPedidos(
    pedidos
  );

  renderLista();
}