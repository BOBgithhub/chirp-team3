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
import { renderCard, createSkeletonCard } from "./chirp-card.js";

const API_BASE_URL = "https://hyperchirp.vercel.app/api";
const chirpsContainer = document.querySelector("#feed");

function showLoading() {
  chirpsContainer.setAttribute("aria-busy", "true");
  chirpsContainer.replaceChildren(createSkeletonCard(), createSkeletonCard());
}

function hideLoading() {
  chirpsContainer.removeAttribute("aria-busy");
}

async function fetchChirps() {
  let fetchUrl = `${API_BASE_URL}/chirps?limit=${getLimit()}`;

  const search = getSearchTerm();
  if (search) fetchUrl += `&search=${encodeURIComponent(search)}`;

  const tag = getTag();
  if (tag) fetchUrl += `&tag=${encodeURIComponent(tag)}`;

  showLoading();

  try {
    const response = await fetch(fetchUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const chirps = await response.json();
    addTagOptions(chirps);
    chirpsContainer.replaceChildren();
    if (chirps.length === 0) {
      chirpsContainer.textContent = "No chirps match your search.";
    } else {
      renderChirps(chirps);
    }
  } catch (error) {
    console.error(error);
  } finally {
    hideLoading();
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
