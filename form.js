const optionsButton = document.querySelector("#more-options");
const optionalFields = document.querySelector("#optional-fields");

function toggleOptionalFields() {
  const isOpen = optionsButton.getAttribute("aria-expanded") === "true";

  optionsButton.setAttribute("aria-expanded", !isOpen);
  optionsButton.textContent = isOpen ? "MORE OPTIONS +" : "MORE OPTIONS −";
  optionalFields.hidden = isOpen;
}

export function initForm() {
  optionsButton.addEventListener("click", toggleOptionalFields);
}
