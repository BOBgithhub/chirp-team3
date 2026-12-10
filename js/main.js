import { hasLikedChirp, handleLikeClick } from "./likes.js";
import { initForm } from "./form.js";
import {
  getSearchTerm,
  getTag,
  getLimit,
  addTagOptions,
  setupFilters,
} from "./search.js";
import { showActiveFilters } from "./search.js";

const API_BASE_URL = "https://hyperchirp.vercel.app/api";
const chirpsContainer = document.querySelector("#feed");

export async function fetchChirps() {
  showActiveFilters(fetchChirps);
  let fetchUrl = `${API_BASE_URL}/chirps?limit=${getLimit()}`;

  const search = getSearchTerm();
  if (search) fetchUrl += `&search=${encodeURIComponent(search)}`;

  const tag = getTag();
  if (tag) fetchUrl += `&tag=${encodeURIComponent(tag)}`;

  try {
    const response = await fetch(fetchUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const chirps = await response.json();
    document.querySelector("#feed-count").textContent =
      `${chirps.length} ${chirps.length === 1 ? "CHIRP" : "CHIRPS"} · NEWEST FIRST`;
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

function renderCard(chirp) {
  const { author_name, content, likes, id, tag, sentiment, created_at } = chirp;
  const alreadyLiked = hasLikedChirp(id);
  const article = document.createElement("article");
  article.classList.add("chirp-card");

  const inner = document.createElement("div");
  inner.classList.add("chirp-inner");

  // Header
  const header = document.createElement("header");
  header.classList.add("chirp-header");

  const avatar = document.createElement("div");
  avatar.classList.add("avatar");
  const avatarInner = document.createElement("span");
  avatarInner.classList.add("avatar-inner");
  avatarInner.textContent = "F";
  avatar.appendChild(avatarInner);

  const authorBlock = document.createElement("div");
  authorBlock.classList.add("author-block");

  const authorName = document.createElement("h3");
  authorName.classList.add("author-name");
  authorName.textContent = author_name;

  const time = document.createElement("time");
  time.classList.add("chirp-time");
  time.setAttribute("datetime", created_at);
  time.textContent = formatChirpTime(created_at);

  authorBlock.append(authorName, time);
  header.append(avatar, authorBlock);

  if (sentiment) {
    const badge = document.createElement("span");
    badge.classList.add("mood-badge", sentiment.toLowerCase());
    badge.textContent = sentiment.charAt(0).toUpperCase() + sentiment.slice(1);
    header.appendChild(badge);
  }

  // Content
  const text = document.createElement("p");
  text.classList.add("chirp-content");
  text.textContent = content;

  // Footer
  const footer = document.createElement("footer");
  footer.classList.add("chirp-footer");

  if (tag) {
    const tagEl = document.createElement("button");
    const tagText = tag.replace(/^#/, "");
    tagEl.setAttribute("aria-label", `Filter by tag: ${tagText}`);
    tagEl.addEventListener("click", async () => {
      document.querySelector("#tag-filter").value = tag;
      await fetchChirps();
      document
        .querySelector("#tag-filter")
        .scrollIntoView({ behavior: "smooth" });
    });
    tagEl.classList.add("chirp-tag");
    tagEl.textContent = `#${tagText}`;
    footer.appendChild(tagEl);
  }

  const likeWrap = document.createElement("div");
  likeWrap.classList.add("like-wrap");

  const button = document.createElement("button");
  button.classList.add("like-button");
  if (alreadyLiked) {
    button.classList.add("liked");
    button.disabled = true;
  }
  button.type = "button";
  button.dataset.id = id;

  const heartTarget = document.createElement("span");
  heartTarget.classList.add("heart-target");

  // SVG needs the SVG namespace
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.classList.add("heart");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"
  );
  svg.appendChild(path);
  heartTarget.appendChild(svg);

  const likeCount = document.createElement("span");
  likeCount.classList.add("like-count");
  likeCount.textContent = likes;

  button.append(heartTarget, likeCount);

  const likeError = document.createElement("p");
  likeError.classList.add("like-error");
  likeError.setAttribute("aria-live", "polite");

  likeWrap.append(button, likeError);
  footer.appendChild(likeWrap);

  // Assemble
  inner.append(header, text, footer);
  article.appendChild(inner);

  return article;
}

function formatChirpTime(value) {
  const date = new Date(value);
  if (isNaN(date)) return value; // fallback if the date can't be parsed

  const day = String(date.getDate()).padStart(2, "0");
  const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day} ${month} ${year} · ${hours}:${minutes}`;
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
fetchChirps();
initForm(API_BASE_URL, fetchChirps);
