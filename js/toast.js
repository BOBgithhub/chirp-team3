const toast = document.querySelector("#toast");
const TOAST_DURATION = 4000;

let toastTimer;

export function createElement(tagName, className, text) {
  const element = document.createElement(tagName);

  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;

  return element;
}

export function showToast() {
  clearTimeout(toastTimer);

  const title = document.createElement("strong");
  title.textContent = "Sent!";

  const message = document.createElement("span");
  message.textContent = "Your chirp is on its way";

  toast.replaceChildren(title, message);
  toast.hidden = false;

  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, TOAST_DURATION);
}
