import type {
  Pedido
} from "../types/Pedido";

export function orderTable(
  pedidos: Pedido[]
): string {

  return `
    <table>

      <thead>

        <tr>
          <th>ID</th>
          <th>Fecha</th>
          <th>Estado</th>
          <th>Total</th>
        </tr>

      </thead>

      <tbody>

        ${pedidos
          .map(
            pedido => `
              <tr>
                <td>${pedido.id}</td>
                <td>${pedido.fecha}</td>
                <td>${pedido.estado}</td>
                <td>$${pedido.total}</td>
              </tr>
            `
          )
          .join("")}

      </tbody>

    </table>
  `;
}