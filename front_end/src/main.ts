import "./styles/global.css";

import { router } from "./router/router";

window.addEventListener("load", () => {
  router();
  const app = document.getElementById("app");
  if (app) app.classList.add("fade-in");
});

window.addEventListener("hashchange", router);