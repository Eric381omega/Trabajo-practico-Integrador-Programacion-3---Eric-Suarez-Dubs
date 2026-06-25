import type {
  Producto
} from "../types/Producto";

import type {
  Categoria
} from "../types/Categoria";

export function productForm(
  categorias: Categoria[],
  producto?: Producto
): string {

  return `
    <form id="product-form">

      <input
        type="text"
        id="nombre"
        value="${producto?.nombre ?? ""}"
        placeholder="Nombre"
        required
      >

      <textarea
        id="descripcion"
      >${producto?.descripcion ?? ""}</textarea>

      <input
        type="number"
        id="precio"
        value="${producto?.precio ?? 0}"
      >

      <input
        type="number"
        id="stock"
        value="${producto?.stock ?? 0}"
      >

      <input
        type="text"
        id="imagen"
        value="${producto?.imagen ?? ""}"
      >

      <select id="categoria">

        ${categorias
          .map(
            categoria =>
              `
              <option
                value="${categoria.id}"
              >
                ${categoria.nombre}
              </option>
              `
          )
          .join("")}

      </select>

      <button type="submit">
        Guardar
      </button>

    </form>
  `;
}