import type { Producto } from "../types/Producto";

const URL = "/data/productos.json";

export async function getProductos(): Promise<Producto[]> {

  const productosStorage =
    localStorage.getItem(
      "productos"
    );

  if (productosStorage) {

    return JSON.parse(
      productosStorage
    );
  }

  const response =
    await fetch(URL);

  if (!response.ok) {

    throw new Error(
      "Error al cargar productos"
    );
  }

  const productos =
    await response.json();

  localStorage.setItem(
    "productos",
    JSON.stringify(productos)
  );

  return productos;
}

export async function getProductosActivos():
Promise<Producto[]> {

  const productos =
    await getProductos();

  return productos.filter(
    p =>
      p.disponible &&
      !p.eliminado
  );
}

export async function getProductoById(
  id: number
): Promise<Producto | undefined> {

  const productos =
    await getProductos();

  return productos.find(
    p => p.id === id
  );
}

export async function getProductosByCategoria(
  categoriaId: number
): Promise<Producto[]> {

  const productos =
    await getProductosActivos();

  return productos.filter(
    p =>
      p.categoriaId ===
      categoriaId
  );
}
