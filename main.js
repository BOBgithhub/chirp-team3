import { initForm } from "./form.js";

const API_BASE_URL = "https://hyperchirp.vercel.app/api";
const chirpsContainer = document.querySelector("#feed");
const form = document.querySelector("#compose-form");
const submitButton = document.querySelector("#submit-button");
const button = document.querySelector(".load-data");
const loader = document.querySelector(".loader");
console.log("JavaScript is running!");

let limit = 10;

async function fetchChirps() {
  const fetchUrl = `${API_BASE_URL}/chirps?limit=${limit}`;
  try {
    const response = await fetch(fetchUrl);
    if (!response.ok) throw new Error("http", response.status);
    const chirps = await response.json();
    console.log("fetched chirps", chirps);
    chirpsContainer.replaceChildren();
    renderChirps(chirps);
    loading(false);
  } catch (error) {
    console.error(error);
  }
}

async function likeChirp(id, btn) {
  try {
    const response = await fetch(`${API_BASE_URL}/chirps/${id}/like`, {
      method: "POST",
    });
    if (!response.ok) throw new Error("http", response.status);
    const chirp = await response.json();
    btn.innerHTML = `❤️ ${chirp.likes}`;
    btn.style.disable = true;
  } catch (error) {
    console.error(error);
  }
}

function renderCard(chirp) {
  const { author_name, content, likes, id, tag, sentiment, created_at } = chirp;
  console.log(chirp);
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
    const tagEl = document.createElement("span");
    tagEl.classList.add("chirp-tag");
    tagEl.textContent = `#${tag}`;
    footer.appendChild(tagEl);
  }

  const likeWrap = document.createElement("div");
  likeWrap.classList.add("like-wrap");

  const button = document.createElement("button");
  button.classList.add("like-button");
  button.type = "button";
  button.dataset.id = id;
  button.setAttribute("aria-label", `Like chirp by ${author_name}`);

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
  console.log(" rendering chirps", chirps);
  chirps.forEach((chirp) => {
    chirpsContainer.appendChild(renderCard(chirp));
  });
  document.querySelectorAll(".like-button").forEach((btn) => {
    btn.addEventListener("click", () => {
      likeChirp(btn.dataset.id, btn);
    });
  });
}

function loading(state) {
  loader.style.opacity = state ? 1 : 0;
  submitButton.textContent = state ? "Loading..." : "Post chirp";
  button.disabled = state;
  submitButton.disabled = state;
}

function handleSubmit() {
  loading(true);
  form.reset();
  fetchChirps();
}

async function postChirp(payload) {
  try {
    const response = await fetch(`${API_BASE_URL}/chirps`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });
    if (response.ok) {
      const data = await response.json();
      console.log(data);
      handleSubmit();
    }
  } catch (error) {
    console.error(error);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  const payload = {
    author_name: formData.get("author_name"),
    content: formData.get("content"),
    tag: formData.get("tag") || undefined,
    is_anonymous: formData.has("is_anonymous"),
    sentiment: formData.get("sentiment"),
  };
  loading(true);
  postChirp(payload);
});

fetchChirps();
initForm();
