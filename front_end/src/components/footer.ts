export function footer(): HTMLElement {

  const footer =
    document.createElement("footer");

  footer.innerHTML = `
    <p>
      FoodStore © 2026
    </p>
  `;

  return footer;
}