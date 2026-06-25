import type { Usuario } from "../types/Usuario";

const URL = "/data/usuarios.json";

const STORAGE_USERS = "foodstore_registered_users";

export async function getUsuarios(): Promise<Usuario[]> {
  const response = await fetch(URL);

  if (!response.ok) {
    throw new Error("Error al cargar usuarios");
  }

  const usuariosJson: Usuario[] =
    await response.json();

  const usuariosStorage: Usuario[] =
    JSON.parse(
      localStorage.getItem(STORAGE_USERS) ?? "[]"
    );

  return [
    ...usuariosJson,
    ...usuariosStorage
  ];
}

export async function getUsuarioByMail(
  mail: string
): Promise<Usuario | undefined> {

  const usuarios = await getUsuarios();

  return usuarios.find(
    usuario =>
      usuario.mail.toLowerCase() ===
      mail.toLowerCase()
  );
}

export async function login(
  mail: string,
  password: string
): Promise<Usuario | null> {

  const usuarios = await getUsuarios();

  const usuario = usuarios.find(
    usuario =>
      usuario.mail.toLowerCase() ===
        mail.toLowerCase()
      &&
      usuario.password === password
      &&
      !usuario.eliminado
  );

  return usuario ?? null;
}

export async function register(
  usuario: Usuario
): Promise<boolean> {

  const usuarios =
    await getUsuarios();

  const existe =
    usuarios.some(
      u =>
        u.mail.toLowerCase() ===
        usuario.mail.toLowerCase()
    );

  if (existe) {
    return false;
  }

  const usuariosStorage: Usuario[] =
    JSON.parse(
      localStorage.getItem(STORAGE_USERS) ?? "[]"
    );

  usuariosStorage.push(usuario);

  localStorage.setItem(
    STORAGE_USERS,
    JSON.stringify(
      usuariosStorage
    )
  );

  return true;
}