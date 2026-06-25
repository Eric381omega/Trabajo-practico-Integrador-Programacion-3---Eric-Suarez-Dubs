import type { Categoria } from "../types/Categoria";

const URL = "/data/categorias.json";

export async function getCategorias(): Promise<Categoria[]> {
const response = await fetch(URL);

if (!response.ok) {
throw new Error("Error al cargar categorías");
}

return await response.json();
}

export async function getCategoriasActivas(): Promise<Categoria[]> {
const categorias = await getCategorias();

return categorias.filter(c => !c.eliminado);
}
