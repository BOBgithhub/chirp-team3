import postalBird from "../assets/images/postal-bird.png";

function createStateBox({ title, message, buttonText, onClick }) {
  const box = document.createElement("div");
  box.classList.add("feed-state");
  box.innerHTML = `
    <h3 class="state-title"></h3>
    <p class="state-message"></p>
    <button type="button" class="primary-button state-button"></button>
  `;

  box.querySelector(".state-title").textContent = title;
  box.querySelector(".state-message").textContent = message;

  const button = box.querySelector(".state-button");
  button.textContent = buttonText;
  button.addEventListener("click", onClick);

  return box;
}

function createBirdSeal() {
  const seal = document.createElement("span");
  seal.classList.add("postal-seal");
  seal.innerHTML = `<img src="${postalBird}" alt="Logo of a bird carrying a letter in its beak" />`;
  return seal;
}

function createErrorKicker() {
  const kicker = document.createElement("p");
  kicker.classList.add("error-kicker");
  kicker.textContent = "POST DELAYED";
  return kicker;
}

export function createErrorState(onRetry) {
  const box = createStateBox({
    title: "COULDN’T LOAD CHIRPS",
    message:
      "The noticeboard is taking a little break. Please try again in a moment.",
    buttonText: "TRY AGAIN",
    onClick: onRetry,
  });

  box.prepend(createErrorKicker());
  return box;
}

export function createNoResultsState(onClear) {
  const box = createStateBox({
    title: "NO CHIRPS FOUND",
    message: "No notes match this search. Try a different word or start fresh.",
    buttonText: "CLEAR FILTERS",
    onClick: onClear,
  });

  box.prepend(createBirdSeal());
  return box;
}
