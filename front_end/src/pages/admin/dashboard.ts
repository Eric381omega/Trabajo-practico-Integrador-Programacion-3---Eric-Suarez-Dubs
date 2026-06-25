import {
  getProductosActivos
} from "../../services/productoService";

import {
  getCategoriasActivas
} from "../../services/categoriaService";

import type {
  Pedido
} from "../../types/Pedido";

export async function renderDashboard(): Promise<void> {

  const app =
    document.getElementById("app");

  if (!app) return;

const productos =
  JSON.parse(
    localStorage.getItem("productos")
    ?? "[]"
  ).filter(
    (p: any) => !p.eliminado
  );

const categorias =
  JSON.parse(
    localStorage.getItem("categorias")
    ?? "[]"
  ).filter(
    (c: any) => !c.eliminado
  );

  const pedidos: Pedido[] =
    JSON.parse(
      localStorage.getItem(
        "pedidos"
      ) ?? "[]"
    );

  const pedidosActivos =
    pedidos.filter(
      pedido =>
        !pedido.eliminado
    );

  const productosDisponibles =
    productos.filter(
      (producto: any) =>
        producto.stock > 0
    ).length;

  const productosSinStock =
    productos.filter(
      (producto: any) =>
        producto.stock <= 0
    ).length;

  const pendientes =
    pedidosActivos.filter(
      pedido =>
        pedido.estado ===
        "PENDIENTE"
    ).length;

  const confirmados =
    pedidosActivos.filter(
      pedido =>
        pedido.estado ===
        "CONFIRMADO"
    ).length;

  const terminados =
    pedidosActivos.filter(
      pedido =>
        pedido.estado ===
        "TERMINADO"
    ).length;

  const cancelados =
    pedidosActivos.filter(
      pedido =>
        pedido.estado ===
        "CANCELADO"
    ).length;

  const ventasTotales =
    pedidosActivos.reduce(
      (
        acumulador,
        pedido
      ) =>
        acumulador +
        pedido.total,
      0
    );

app.innerHTML = `
  <div class="dashboard-container">

    <h1>
      Panel de Administración
    </h1>

    <h2>
      Estadísticas Generales
    </h2>

    <div class="stats-grid">

      <div class="stat-card">
        <h3>Categorías</h3>
        <span>${categorias.length}</span>
      </div>

      <div class="stat-card">
        <h3>Productos</h3>
        <span>${productos.length}</span>
      </div>

      <div class="stat-card">
        <h3>Pedidos</h3>
        <span>${pedidosActivos.length}</span>
      </div>

      <div class="stat-card">
        <h3>Ventas</h3>
        <span>$${ventasTotales}</span>
      </div>

    </div>

    <h2>
      Estado de Pedidos
    </h2>

    <div class="stats-grid">

      <div class="stat-card">
        <h3>Pendientes</h3>
        <span>${pendientes}</span>
      </div>

      <div class="stat-card">
        <h3>Confirmados</h3>
        <span>${confirmados}</span>
      </div>

      <div class="stat-card">
        <h3>Terminados</h3>
        <span>${terminados}</span>
      </div>

      <div class="stat-card">
        <h3>Cancelados</h3>
        <span>${cancelados}</span>
      </div>

    </div>

    <h2>
      Administración
    </h2>

    <div class="admin-links">

      <a href="#/admin/categories">
        📂 Gestionar Categorías
      </a>

      <a href="#/admin/products">
        🍔 Gestionar Productos
      </a>

      <a href="#/admin/orders">
        📦 Gestionar Pedidos
      </a>

      <a href="#/home">
        🏠 Volver al sitio
      </a>

    </div>

  </div>
`;
}
