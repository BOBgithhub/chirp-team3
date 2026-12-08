import { showToast } from "../toast.js";

const optionsButton = document.querySelector("#more-options");
const optionalFields = document.querySelector("#optional-fields");
const form = document.querySelector("#compose-form");
const submitButton = document.querySelector("#submit-button");
const anonymousCheckbox = document.querySelector("#is-anonymous");
const formError = document.querySelector("#form-error");
const contentInput = document.querySelector("#content");
const nameInput = document.querySelector("#author-name");
const avatarInput = document.querySelector("#author-avatar");
const characterCount = document.querySelector("#character-count");

export const MAX_CONTENT_LENGTH = 280;

function removeHash(tag) {
  return tag.startsWith("#") ? tag.slice(1) : tag;
}

function setOptionalFieldsOpen(shouldOpen) {
  optionsButton.setAttribute("aria-expanded", shouldOpen);
  optionsButton.textContent = shouldOpen ? "MORE OPTIONS −" : "MORE OPTIONS +";
  optionalFields.hidden = !shouldOpen;
}

function toggleOptionalFields() {
  const isOpen = optionsButton.getAttribute("aria-expanded") === "true";
  setOptionalFieldsOpen(!isOpen);
}

function handleAnonymousChange() {
  const isAnonymous = anonymousCheckbox.checked;
  nameInput.disabled = isAnonymous;
  nameInput.value = isAnonymous ? "Anonymous" : "";
  nameInput.placeholder = isAnonymous ? "Anonymous" : "Your name";
}

function handleFormInput(event) {
  const input = event.target;

  if (input.hasAttribute("aria-invalid")) clearFieldError(input);
  formError.textContent = "";
  updateContentCounter();
}

export function updateContentCounter() {
  const length = contentInput.value.length;
  characterCount.textContent = `${length} / ${MAX_CONTENT_LENGTH}`;
}

async function postChirp(chirp, API_URL) {
  const response = await fetch(`${API_URL}/chirps`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(chirp),
  });
  const result = await response.json().catch(() => ({}));
  return { response, result };
}

function getFormData() {
  const formData = new FormData(form);
  const isAnonymous = anonymousCheckbox.checked;

  const chirp = {
    author_name: isAnonymous
      ? "Anonymous"
      : String(formData.get("author_name")).trim(),
    content: String(formData.get("content")).trim(),
    is_anonymous: isAnonymous,
  };
  const avatar = String(formData.get("author_avatar") || "").trim();
  const tag = removeHash(String(formData.get("tag") || "").trim());
  const sentiment = String(formData.get("sentiment") || "");

  if (avatar) chirp.author_avatar = avatar;
  if (tag) chirp.tag = tag;
  if (sentiment) chirp.sentiment = sentiment;

  return chirp;
}

function isValidImageUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateForm() {
  const errors = [];
  const content = contentInput.value;
  const avatar = avatarInput.value.trim();

  if (!anonymousCheckbox.checked && !nameInput.value.trim()) {
    errors.push({
      input: nameInput,
      message: "Enter your name or post as anonymous.",
    });
  }

  if (!content.trim()) {
    errors.push({
      input: contentInput,
      message: "Write a message before sending.",
    });
  }

  if (avatar && !isValidImageUrl(avatar)) {
    errors.push({
      input: avatarInput,
      message: "Enter a full image link starting with http:// or https://",
    });
  }

  return errors;
}

function focusField(input) {
  if (optionalFields.contains(input)) setOptionalFieldsOpen(true);
  input.focus();
}

function showFieldError(input, message) {
  const errorElement = document.getElementById(`${input.id}-error`);
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", "true");
}

function clearFieldError(input) {
  const errorElement = document.getElementById(`${input.id}-error`);
  errorElement.textContent = "";
  input.removeAttribute("aria-invalid");
}

function clearAllErrors() {
  formError.textContent = "";

  form.querySelectorAll(".field-error").forEach((message) => {
    message.textContent = "";
  });

  form.querySelectorAll("[aria-invalid]").forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
}

function resetForm() {
  form.reset();
  nameInput.disabled = false;
  nameInput.placeholder = "Your name";
  setOptionalFieldsOpen(false);
  updateContentCounter();
}

async function handleSubmit(event, API_URL, fetchChirps) {
  event.preventDefault();
  if (form.getAttribute("aria-busy") === "true") return;
  clearAllErrors();

  const errors = validateForm();
  if (errors.length > 0) {
    errors.forEach(({ input, message }) => showFieldError(input, message));
    focusField(errors[0].input);
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "SENDING…";
  form.setAttribute("aria-busy", "true");
  const newChirp = getFormData();

  try {
    const { response, result } = await postChirp(newChirp, API_URL);
    if (!response.ok) {
      throw new Error(result.error || `Request failed (${response.status})`);
    }
    handlePostSuccess(result, fetchChirps);
  } catch (error) {
    formError.textContent = `Error sending chirp: ${error.message}`;
  } finally {
    form.removeAttribute("aria-busy");
    submitButton.disabled = false;
    submitButton.textContent = "SEND CHIRP";
  }
}

function handlePostSuccess(result, fetchChirps) {
  resetForm();
  showToast();
  fetchChirps();
}

export function initForm(API_URL, fetchChirps) {
  optionsButton.addEventListener("click", toggleOptionalFields);
  anonymousCheckbox.addEventListener("change", handleAnonymousChange);
  form.addEventListener("submit", (event) =>
    handleSubmit(event, API_URL, fetchChirps)
  );
  form.addEventListener("input", handleFormInput);
}
