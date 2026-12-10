const searchInput = document.querySelector("#search");
const tagFilter = document.querySelector("#tag-filter");
const limitFilter = document.querySelector("#limit-filter");
const activeFilters = document.querySelector("#active-filters");
const feedCount = document.querySelector("#feed-count");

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

function makeChip(label, clear, onChange) {
  const chip = document.createElement("button");
  chip.classList.add("filter-chip");
  chip.textContent = `${label} ×`;
  chip.setAttribute("aria-label", `Remove filter ${label}`);
  chip.addEventListener("click", () => {
    clear();
    onChange();
  });
  return chip;
}

export function showActiveFilters(onChange) {
  activeFilters.replaceChildren();
  const search = getSearchTerm();
  if (search)
    activeFilters.append(
      makeChip(`"${search}"`, () => (searchInput.value = ""), onChange)
    );
  if (tagFilter.value)
    activeFilters.append(
      makeChip(`#${tagFilter.value}`, () => (tagFilter.value = ""), onChange)
    );
  feedCount.hidden = activeFilters.children.length > 0;
}
