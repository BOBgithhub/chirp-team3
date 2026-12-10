import { hasLikedChirp } from "./likes.js";

const HEART_PATH =
  "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z";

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

export function getInitials(name) {
  const initials = String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0] || "")
    .join("");

  return (initials || "AN").toUpperCase();
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function createCardAvatar(chirp) {
  const wrapper = document.createElement("div");
  wrapper.classList.add("avatar");

  function showInitials() {
    wrapper.innerHTML = `<span class="avatar-inner"></span>`;
    wrapper.querySelector(".avatar-inner").textContent = getInitials(
      chirp.is_anonymous ? null : chirp.author_name
    );
  }

  if (!chirp.author_avatar || chirp.is_anonymous) {
    showInitials();
    return wrapper;
  }

  const image = document.createElement("img");
  image.alt = "";
  image.src = chirp.author_avatar;
  image.addEventListener("error", showInitials, { once: true });
  wrapper.appendChild(image);

  return wrapper;
}

function createCardMoodBadge(sentiment) {
  const badge = document.createElement("span");
  badge.classList.add("mood-badge", sentiment.toLowerCase());
  badge.textContent = capitalize(sentiment);
  return badge;
}

function createCardHeader(chirp) {
  const { author_name, created_at, sentiment } = chirp;

  const header = document.createElement("header");
  header.classList.add("chirp-header");
  header.innerHTML = `
    <div class="author-block">
      <h3 class="author-name"></h3>
      <time class="chirp-time"></time>
    </div>
  `;

  header.querySelector(".author-name").textContent = author_name;

  const time = header.querySelector(".chirp-time");
  time.setAttribute("datetime", created_at);
  time.textContent = formatChirpTime(created_at);

  header.prepend(createCardAvatar(chirp));

  if (sentiment) {
    header.appendChild(createCardMoodBadge(sentiment));
  }

  return header;
}

function createCardContent(content) {
  const text = document.createElement("p");
  text.classList.add("chirp-content");
  text.textContent = content;
  return text;
}

function createCardTag(tag) {
  const tagEl = document.createElement("span");
  tagEl.classList.add("chirp-tag");
  tagEl.textContent = `#${tag}`;
  return tagEl;
}

function createCardLikeButton({ id, likes }) {
  const wrap = document.createElement("div");
  wrap.classList.add("like-wrap");
  wrap.innerHTML = `
    <button type="button" class="like-button">
      <span class="heart-target">
        <svg class="heart" viewBox="0 0 24 24" aria-hidden="true">
          <path d="${HEART_PATH}" />
        </svg>
      </span>
      <span class="like-count"></span>
    </button>
    <p class="like-error" aria-live="polite"></p>
  `;

  const button = wrap.querySelector(".like-button");
  button.dataset.id = id;
  wrap.querySelector(".like-count").textContent = likes;

  if (hasLikedChirp(id)) {
    button.classList.add("liked");
    button.disabled = true;
  }

  return wrap;
}

function createCardFooter(chirp) {
  const footer = document.createElement("footer");
  footer.classList.add("chirp-footer");

  if (chirp.tag) {
    footer.appendChild(createCardTag(chirp.tag));
  }
  footer.appendChild(createCardLikeButton(chirp));

  return footer;
}

export function renderCard(chirp) {
  const article = document.createElement("article");
  article.classList.add("chirp-card");

  const inner = document.createElement("div");
  inner.classList.add("chirp-inner");
  inner.append(
    createCardHeader(chirp),
    createCardContent(chirp.content),
    createCardFooter(chirp)
  );

  article.appendChild(inner);
  return article;
}
