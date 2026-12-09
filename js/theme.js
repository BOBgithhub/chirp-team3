const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");
const logo = document.querySelector("#brand-image");

function setTheme(theme) {
  const otherTheme = theme === "dark" ? "light" : "dark";

  root.dataset.theme = theme;
  themeButton.textContent = otherTheme.toUpperCase();
  themeButton.setAttribute("aria-label", `Switch to ${otherTheme} theme`);
  logo.src = `./assets/images/chirp-logo-${theme}.webp`;
}

function toggleTheme() {
  const currentTheme = root.dataset.theme;
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  setTheme(newTheme, true);
}

export function setupTheme(onChange) {
  themeButton.addEventListener("click", toggleTheme);
}
