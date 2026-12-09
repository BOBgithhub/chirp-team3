const searchInput = document.querySelector("#search");
const tagFilter = document.querySelector("#tag-filter");
const limitFilter = document.querySelector("#limit-filter");

export function getSearchTerm() {
  return searchInput.value.trim();
}

export function getTag() {
  return tagFilter.value;
}

export function getLimit() {
  return limitFilter.value;
}

// Add a dropdown option for any tag we haven't seen yet
export function addTagOptions(chirps) {
  const existing = [...tagFilter.options].map((option) => option.value);

  chirps.forEach(({ tag }) => {
    if (tag && !existing.includes(tag)) {
      tagFilter.add(new Option(`#${tag}`, tag));
      existing.push(tag);
    }
  });
}

export function setupFilters(onChange) {
  searchInput.addEventListener("change", onChange);
  tagFilter.addEventListener("change", onChange);
  limitFilter.addEventListener("change", onChange);
}
