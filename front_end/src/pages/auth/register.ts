import { register } from "../../services/usuarioService";
import { Rol } from "../../types/Rol";
import type { Usuario } from "../../types/Usuario";
import { setCurrentUser } from "../../utils/auth";

export function renderRegister(): void {

  const app =
    document.getElementById("app");

  if (!app) return;

app.innerHTML = `
  <div class="auth-container">

    <div class="auth-card">

      <h1>🍔 FoodStore</h1>

      <h2>Crear cuenta</h2>

      <form id="register-form">

        <input
          type="text"
          id="nombre"
          placeholder="Nombre"
          required
        >

        <input
          type="text"
          id="apellido"
          placeholder="Apellido"
          required
        >

        <input
          type="email"
          id="mail"
          placeholder="Correo electrónico"
          required
        >

        <input
          type="text"
          id="celular"
          placeholder="Celular"
        >

        <input
          type="password"
          id="password"
          placeholder="Contraseña"
          required
        >

        <input
          type="password"
          id="confirmPassword"
          placeholder="Confirmar contraseña"
          required
        >

        <button type="submit">
          Registrarse
        </button>

      </form>

      <div id="error"></div>

      <p style="margin-top:20px; text-align:center;">
        ¿Ya tienes cuenta?
        <a href="#/login">
          Iniciar sesión
        </a>
      </p>

    </div>

  </div>
`;



  const form =
    document.getElementById(
      "register-form"
    ) as HTMLFormElement;

  form.addEventListener(
    "submit",
    async (event) => {

      event.preventDefault();

      const nombre =
        (document.getElementById(
          "nombre"
        ) as HTMLInputElement).value;

      const apellido =
        (document.getElementById(
          "apellido"
        ) as HTMLInputElement).value;

      const mail =
        (document.getElementById(
          "mail"
        ) as HTMLInputElement).value;

      const celular =
        (document.getElementById(
          "celular"
        ) as HTMLInputElement).value;

      const password =
        (document.getElementById(
          "password"
        ) as HTMLInputElement).value;

      const confirmPassword =
        (document.getElementById(
          "confirmPassword"
        ) as HTMLInputElement).value;

      const error =
        document.getElementById(
          "error"
        );

      if (
        password !==
        confirmPassword
      ) {

        if (error) {
          error.textContent =
            "Las contraseñas no coinciden";
        }

        return;
      }

      if (password.length < 6) {

      if (error) {

      error.textContent =
      "La contraseña debe tener al menos 6 caracteres";

  }

  return;
}

      const usuario: Usuario = {
        id: Date.now(),
        nombre,
        apellido,
        mail,
        celular,
        password,
        rol: Rol.USUARIO,
        eliminado: false
      };

      const registrado =
        await register(
          usuario
        );

      if (!registrado) {

        if (error) {
          error.textContent =
            "Ya existe un usuario con ese correo";
        }

        return;
      }

setCurrentUser(usuario);

alert(
  "Usuario registrado correctamente"
);

location.hash =
  "#/home";
    }
  );
}