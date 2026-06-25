import {
  getCart,
  getSubtotal,
  clearCart
} from "../../utils/cart";

import { FormaPago }
from "../../types/FormaPago";

import { Estado }
from "../../types/Estado";

import type { Pedido }
from "../../types/Pedido";

import {
  getCurrentUser
} from "../../utils/auth";

export function renderCheckout(): void {

  const app =
    document.getElementById("app");

  if (!app) return;

  const carrito =
    getCart();

  const subtotal =
    getSubtotal();

  const envio =
    subtotal > 0
      ? 1500
      : 0;

  const total =
    subtotal + envio;

  if (carrito.length === 0) {

    app.innerHTML = `
      <h1>Checkout</h1>

      <p>
        No hay productos en el carrito.
      </p>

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

    return;
  }

  app.innerHTML = `
    <h1>
      Checkout
    </h1>

    <h2>
      Resumen de compra
    </h2>

    <div id="resumen-compra">

      ${carrito.map(
        item => `
          <div>

            <strong>
              ${item.producto.nombre}
            </strong>

            <p>
              Cantidad:
              ${item.cantidad}
            </p>

            <p>
              Subtotal:
              $${item.producto.precio * item.cantidad}
            </p>

          </div>
        `
      ).join("")}

    </div>

    <hr>

    <p>
      Subtotal:
      $${subtotal}
    </p>

    <p>
      Envío:
      $${envio}
    </p>

    <h2>
      Total:
      $${total}
    </h2>

    <label>
      Teléfono
    </label>

    <br>

    <input
      id="telefono"
      type="text"
      placeholder="Ingrese teléfono"
    >

    <br><br>

    <label>
      Forma de pago
    </label>

    <br>

    <select id="formaPago">

      <option value="TARJETA">
        Tarjeta
      </option>

      <option value="TRANSFERENCIA">
        Transferencia
      </option>

      <option value="EFECTIVO">
        Efectivo
      </option>

    </select>

    <br><br>

    <button id="confirmar-btn">
      Confirmar compra
    </button>

    <button id="cancelar-btn">
      Cancelar
    </button>
  `;

  document
    .getElementById(
      "cancelar-btn"
    )
    ?.addEventListener(
      "click",
      () => {

        location.hash =
          "#/cart";

      }
    );

  document
    .getElementById(
      "confirmar-btn"
    )
    ?.addEventListener(
      "click",
      () => {

        const usuario =
          getCurrentUser();

        if (!usuario) {

          alert(
            "Debe iniciar sesión"
          );

          return;
        }

        const telefono =
          (
            document.getElementById(
              "telefono"
            ) as HTMLInputElement
          ).value.trim();

        if (
          telefono.length < 6
        ) {

          alert(
            "Ingrese un teléfono válido"
          );

          return;
        }

        const formaPago =
          (
            document.getElementById(
              "formaPago"
            ) as HTMLSelectElement
          ).value as FormaPago;

        const detalles =
          carrito.map(
            item => ({
              idProducto:
                item.producto.id,

              cantidad:
                item.cantidad,

              subtotal:
                item.producto.precio *
                item.cantidad
            })
          );

        const pedido: Pedido = {

          id: Date.now(),

          usuarioId:
            usuario.id,

          fecha:
            new Date()
              .toISOString(),

          estado:
            Estado.PENDIENTE,

          formaPago,

          detalles,

          total,

          eliminado:
            false
        };

        const pedidos =
          JSON.parse(
            localStorage.getItem(
              "pedidos"
            ) ?? "[]"
          );

        pedidos.push(
          pedido
        );

        localStorage.setItem(
          "pedidos",
          JSON.stringify(
            pedidos
          )
        );

        clearCart();

        alert(
          "Pedido realizado correctamente"
        );

        location.hash =
          "#/my-orders";

      }
    );
}