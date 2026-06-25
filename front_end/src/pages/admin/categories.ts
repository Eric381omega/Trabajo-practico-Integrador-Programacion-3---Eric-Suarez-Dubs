import type { Categoria } from "../../types/Categoria";
import { getCategorias } from "../../services/categoriaService";

export async function renderCategories(): Promise<void> {

  const app = document.getElementById("app");

  if (!app) return;

  if (!localStorage.getItem("categorias")) {

    const categoriasJson =
      await getCategorias();

    localStorage.setItem(
      "categorias",
      JSON.stringify(categoriasJson)
    );
  }

  app.innerHTML = `
    <h1>Categorías</h1>

    <button id="nueva-categoria">
      Nueva Categoría
    </button>

    <hr>

    <div id="lista-categorias"></div>

    <a href="#/admin/dashboard">
      Volver al panel
    </a>

  `
  ;

  renderLista();

  document
    .getElementById("nueva-categoria")
    ?.addEventListener(
      "click",
      crearCategoria
    );
}

function obtenerCategorias(): Categoria[] {

  return JSON.parse(
    localStorage.getItem(
      "categorias"
    ) ?? "[]"
  );
}

function guardarCategorias(
  categorias: Categoria[]
): void {

  localStorage.setItem(
    "categorias",
    JSON.stringify(categorias)
  );
}

function renderLista(): void {

  const lista =
    document.getElementById(
      "lista-categorias"
    );

  if (!lista) return;

  const categorias =
    obtenerCategorias()
      .filter(
        c => !c.eliminado
      );

  lista.innerHTML = "";

  categorias.forEach(
    categoria => {

      const div =
        document.createElement(
          "div"
        );

      div.innerHTML = `
        <h3>${categoria.nombre}</h3>

        <p>
          ${categoria.descripcion ?? ""}
        </p>

        <button
          class="editar"
          data-id="${categoria.id}"
        >
          Editar
        </button>

        <button
          class="eliminar"
          data-id="${categoria.id}"
        >
          Eliminar
        </button>

        <hr>
      `;

      lista.appendChild(div);
    }
  );

  document
    .querySelectorAll(".editar")
    .forEach(btn => {

      btn.addEventListener(
        "click",
        () => {

          const id =
            Number(
              (btn as HTMLElement)
                .dataset.id
            );

          editarCategoria(id);
        }
      );
    });

  document
    .querySelectorAll(".eliminar")
    .forEach(btn => {

      btn.addEventListener(
        "click",
        () => {

          const id =
            Number(
              (btn as HTMLElement)
                .dataset.id
            );

          eliminarCategoria(id);
        }
      );
    });
}

function crearCategoria(): void {

  const nombre =
    prompt(
      "Nombre de la categoría:"
    );

  if (
    !nombre ||
    !nombre.trim()
  ) {

    alert(
      "El nombre es obligatorio"
    );

    return;
  }

  const descripcion =
    prompt(
      "Descripción:"
    ) ?? "";

  const categorias =
    obtenerCategorias();

  const nueva: Categoria = {
    id: Date.now(),
    nombre,
    descripcion,
    eliminado: false
  };

  categorias.push(nueva);

  guardarCategorias(
    categorias
  );

  renderLista();
}

function editarCategoria(
  id: number
): void {

  const categorias =
    obtenerCategorias();

  const categoria =
    categorias.find(
      c => c.id === id
    );

  if (!categoria) return;

  const nombre =
    prompt(
      "Nuevo nombre:",
      categoria.nombre
    );

  if (
    nombre &&
    nombre.trim()
  ) {

    categoria.nombre =
      nombre;
  }

  const descripcion =
    prompt(
      "Nueva descripción:",
      categoria.descripcion ?? ""
    );

  if (
    descripcion !== null
  ) {

    categoria.descripcion =
      descripcion;
  }

  guardarCategorias(
    categorias
  );

  renderLista();
}

function eliminarCategoria(
  id: number
): void {

  const confirmar =
    confirm(
      "¿Eliminar categoría?"
    );

  if (!confirmar) return;

  const categorias =
    obtenerCategorias();

  const categoria =
    categorias.find(
      c => c.id === id
    );

  if (!categoria) return;

  categoria.eliminado =
    true;

  guardarCategorias(
    categorias
  );

  renderLista();
}