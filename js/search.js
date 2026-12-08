const searchInput = document.querySelector("#search");

export function getSearchTerm() {
  return searchInput.value.trim();
}

export function setupSearch(onSearch) {
  searchInput.addEventListener("change", onSearch);
}
