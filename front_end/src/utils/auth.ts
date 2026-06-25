import type { Usuario } from "../types/Usuario";

import {
STORAGE_USER
} from "./constants";

import {
save,
load,
remove
} from "./storage";

export function setCurrentUser(
usuario: Usuario
): void {

save(STORAGE_USER, usuario);
}

export function getCurrentUser():
Usuario | null {

return load<Usuario>(
STORAGE_USER
);
}

export function logout(): void {

remove(STORAGE_USER);

location.hash = "#/login";
}

export function isLogged(): boolean {

return getCurrentUser() !== null;
}

export function isAdmin(): boolean {

const usuario =
getCurrentUser();

return usuario?.rol === "ADMIN";
}

export function isUser(): boolean {

const usuario =
getCurrentUser();

return usuario?.rol === "USUARIO";
}
