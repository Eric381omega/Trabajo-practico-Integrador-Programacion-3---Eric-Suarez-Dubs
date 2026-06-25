import type {
  Categoria
} from "../types/Categoria";

export function categoryForm(
  categoria?: Categoria
): string {

  return `
    <form id="category-form">

      <input
        type="text"
        id="nombre"
        placeholder="Nombre"
        value="${categoria?.nombre ?? ""}"
        required
      >

      <textarea
        id="descripcion"
        placeholder="Descripción"
      >${categoria?.descripcion ?? ""}</textarea>

      <button type="submit">
        Guardar
      </button>

    </form>
  `;
}