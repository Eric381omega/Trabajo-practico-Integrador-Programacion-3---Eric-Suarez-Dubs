import { login } from "../../services/usuarioService";
import { setCurrentUser } from "../../utils/auth";
import { Rol } from "../../types/Rol";

export function renderLogin(): void {
  const app = document.getElementById("app");

  if (!app) return;

app.innerHTML = `
<div class="auth-container">

  <div class="auth-card">

    <h1>FoodStore</h1>

    <h2>Iniciar sesión</h2>

    <form id="login-form">

  <input
    type="email"
    id="mail"
    placeholder="Correo"
    required
  >

  <input
    type="password"
    id="password"
    placeholder="Contraseña"
    required
  >

  <button type="submit">
    Ingresar
  </button>

</form>

    <div id="error"></div>

    <p>
      ¿No tienes cuenta?
      <a href="#/register">
        Registrarse
      </a>
    </p>

  </div>

</div>
`;

  const form =
    document.getElementById("login-form") as HTMLFormElement;

  form.addEventListener(
    "submit",
    async (event) => {

      event.preventDefault();

      const mailInput =
        document.getElementById("mail") as HTMLInputElement;

      const passwordInput =
        document.getElementById("password") as HTMLInputElement;

      const mail = mailInput.value;
      const password = passwordInput.value;

      const usuario =
        await login(mail, password);

      if (!usuario) {

        const error =
          document.getElementById("error");

        if (error) {
          error.textContent =
            "Usuario o contraseña incorrectos";
        }

        return;
      }

      setCurrentUser(usuario);

    if (usuario.rol === "ADMIN") {

    location.hash =
    "#/admin/dashboard";

  } else {

  location.hash =
    "#/home";
}
    }
  );
}