import type { Producto }
from "../types/Producto";

import {
STORAGE_CART
} from "./constants";

import {
load,
save
} from "./storage";

export interface CartItem {
producto: Producto;
cantidad: number;
}

export function getCart():
CartItem[] {

return (
load<CartItem[]>(
STORAGE_CART
) ?? []
);
}

export function saveCart(
cart: CartItem[]
): void {

save(STORAGE_CART, cart);
}

export function clearCart():
void {

saveCart([]);
}

export function addToCart(
producto: Producto,
cantidad = 1
): void {

const cart = getCart();

const item = cart.find(
i => i.producto.id === producto.id
);

if (item) {

  const nuevaCantidad =
    item.cantidad + cantidad;

  if (
    nuevaCantidad >
    producto.stock
  ) {

    alert(
      "No hay suficiente stock"
    );

    return;
  }

  item.cantidad =
    nuevaCantidad;

} else {

  if (
    cantidad >
    producto.stock
  ) {

    alert(
      "No hay suficiente stock"
    );

    return;
  }

  cart.push({
    producto,
    cantidad
  });
}

saveCart(cart);
}

export function removeFromCart(
productoId: number
): void {

const cart =
getCart().filter(
item =>
item.producto.id !==
productoId
);

saveCart(cart);
}

export function getSubtotal():
number {

return getCart().reduce(
(acc, item) =>
acc +
item.producto.precio *
item.cantidad,
0
);
}

export function getItemsCount():
number {

return getCart().reduce(
(acc, item) =>
acc + item.cantidad,
0
);
}

export function increaseQuantity(
  productoId: number
): void {

  const cart = getCart();

  const item = cart.find(
    i => i.producto.id === productoId
  );

  if (item) {

  if (
    item.cantidad >=
    item.producto.stock
  ) {

    alert(
      "Stock máximo alcanzado"
    );

    return;
  }

  item.cantidad++;
}

  saveCart(cart);
}

export function decreaseQuantity(
  productoId: number
): void {

  const cart = getCart();

  const item = cart.find(
    i => i.producto.id === productoId
  );

  if (!item) return;

  item.cantidad--;

  if (item.cantidad <= 0) {

    const nuevoCart =
      cart.filter(
        i =>
          i.producto.id !==
          productoId
      );

    saveCart(nuevoCart);
    return;
  }

  saveCart(cart);
}
