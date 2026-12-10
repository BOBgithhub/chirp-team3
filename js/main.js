import { handleLikeClick } from "./likes.js";
import { initForm } from "./form.js";
import {
  getSearchTerm,
  getTag,
  getLimit,
  addTagOptions,
  setupFilters,
} from "./search.js";
import { setupTheme } from "./theme.js";
import { renderCard } from "./chirp-card.js";

const API_BASE_URL = "https://hyperchirp.vercel.app/api";
const chirpsContainer = document.querySelector("#feed");

async function fetchChirps() {
  let fetchUrl = `${API_BASE_URL}/chirps?limit=${getLimit()}`;

  const search = getSearchTerm();
  if (search) fetchUrl += `&search=${encodeURIComponent(search)}`;

  const tag = getTag();
  if (tag) fetchUrl += `&tag=${encodeURIComponent(tag)}`;

  try {
    const response = await fetch(fetchUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const chirps = await response.json();
    addTagOptions(chirps);
    console.log("fetched chirps", chirps);
    chirpsContainer.replaceChildren();
    if (chirps.length === 0) {
      chirpsContainer.textContent = "No chirps match your search.";
    } else {
      renderChirps(chirps);
    }
  } catch (error) {
    console.error(error);
  }
}

function renderChirps(chirps) {
  chirps.forEach((chirp) => {
    chirpsContainer.appendChild(renderCard(chirp));
  });
  document.querySelectorAll(".like-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      handleLikeClick(btn, API_BASE_URL);
    });
  });
}

setupFilters(fetchChirps);
setupTheme();
fetchChirps();
initForm(API_BASE_URL, fetchChirps);
