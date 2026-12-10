import { handleLikeClick } from "./likes.js";
import { initForm } from "./form.js";
import {
  getSearchTerm,
  getTag,
  addTagOptions,
  setupFilters,
  showActiveFilters,
  clearFilters,
} from "./search.js";
import { setupTheme } from "./theme.js";
import { renderCard, createSkeletonCard } from "./chirp-card.js";
import { createErrorState, createNoResultsState } from "./feed-states.js";

const API_BASE_URL = "https://hyperchirp.vercel.app/api";
const chirpsContainer = document.querySelector("#feed");
const showMoreButton = document.querySelector("#show-more");
let allChirps = [];
let shown = 10;

function showLoading() {
  chirpsContainer.setAttribute("aria-busy", "true");
  chirpsContainer.replaceChildren(createSkeletonCard(), createSkeletonCard());
}

function hideLoading() {
  chirpsContainer.removeAttribute("aria-busy");
}

function handleClearFilters() {
  clearFilters();
  fetchChirps();
}

async function fetchChirps() {
  showActiveFilters(fetchChirps);
  let fetchUrl = `${API_BASE_URL}/chirps?limit=100`;

  const search = getSearchTerm();
  if (search) fetchUrl += `&search=${encodeURIComponent(search)}`;

  const tag = getTag();
  if (tag) fetchUrl += `&tag=${encodeURIComponent(tag)}`;

  showLoading();

  try {
    const response = await fetch(fetchUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const chirps = await response.json();
    allChirps = chirps;
    shown = 10;
    addTagOptions(chirps);
    showChirps();
  } catch (error) {
    chirpsContainer.replaceChildren(createErrorState(fetchChirps));
    console.error(error);
  } finally {
    hideLoading();
  }
}

async function filterByTag(tag) {
  const tagFilter = document.querySelector("#tag-filter");
  tagFilter.value = tag;
  await fetchChirps();
  tagFilter.scrollIntoView({
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth",
  });
}

function renderChirps(chirps) {
  chirps.forEach((chirp) => {
    chirpsContainer.appendChild(renderCard(chirp, filterByTag));
  });
  document.querySelectorAll(".like-button").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const likes = await handleLikeClick(btn, API_BASE_URL);
      if (likes !== undefined) {
        allChirps.find((chirp) => chirp.id === btn.dataset.id).likes = likes;
      }
    });
  });
}

function showChirps() {
  chirpsContainer.removeAttribute("aria-busy");
  const count = Math.min(shown, allChirps.length);
  document.querySelector("#live-status").textContent =
    `Showing ${count} ${count === 1 ? "chirp" : "chirps"}`;
  document.querySelector("#feed-count").textContent =
    `${count} ${count === 1 ? "CHIRP" : "CHIRPS"} · NEWEST FIRST`;
  chirpsContainer.replaceChildren();
  if (allChirps.length === 0) {
    chirpsContainer.replaceChildren(createNoResultsState(handleClearFilters));
  } else {
    renderChirps(allChirps.slice(0, shown));
  }
  showMoreButton.hidden = shown >= allChirps.length;
}

showMoreButton.addEventListener("click", () => {
  shown += 10;
  showChirps();
});

setupFilters(fetchChirps);
setupTheme();
fetchChirps();
initForm(API_BASE_URL, fetchChirps);
