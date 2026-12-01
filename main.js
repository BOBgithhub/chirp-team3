const API_BASE_URL = `https://hyperchirp.vercel.app/api`;
const chirpsContainer = document.querySelector("#feed");
const form = document.querySelector("#compose-form");
const submitButton = document.querySelector("#submit-button");
const button = document.querySelector(".load-data");
const loader = document.querySelector(".loader");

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
  const { author_name, content, likes, id, tag, sentiment } = chirp;
  const div = document.createElement("div");
  div.classList.add("chirp");
  div.innerHTML = `
            <h3>${author_name}</h3>
            <p>${content}</p>
            <button data-id="${id}" class="like-btn">❤️ ${likes}</button>
            <div class="pills-group">
                ${tag ? `<div class="tag">#${tag}</div>` : ""}
                ${sentiment ? `<div class="sentiment ${sentiment.toLowerCase()}">${sentiment}</div>` : ""}
            </div>
    `;
  return div;
}

function renderChirps(chirps) {
  console.log(" rendering chirps", chirps);
  chirps.forEach((chirp) => {
    chirpsContainer.appendChild(renderCard(chirp));
  });
  document.querySelectorAll(".like-btn").forEach((btn) => {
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
