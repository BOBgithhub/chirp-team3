import logoLight from "../assets/images/chirp-logo-light.webp";
import logoDark from "../assets/images/chirp-logo-dark.webp";

const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");
const logo = document.querySelector("#brand-image");

const logos = { light: logoLight, dark: logoDark };

export function getPreferredTheme() {
  const savedTheme = localStorage.getItem("chirpTheme");

  if (savedTheme === "light" || savedTheme === "dark") {
    return savedTheme;
  }

  const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function setTheme(theme, shouldSave = false) {
  const otherTheme = theme === "dark" ? "light" : "dark";

  root.dataset.theme = theme;
  themeButton.textContent = otherTheme.toUpperCase();
  themeButton.setAttribute("aria-label", `Switch to ${otherTheme} theme`);
  logo.src = logos[theme];

  if (shouldSave) {
    localStorage.setItem("chirpTheme", theme);
  }
}

function toggleTheme() {
  const currentTheme = root.dataset.theme;
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  setTheme(newTheme, true);
}

export function setupTheme() {
  themeButton.addEventListener("click", toggleTheme);
  setTheme(getPreferredTheme());
}
