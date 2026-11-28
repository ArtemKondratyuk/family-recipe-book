// components/search.js
export function setupSearch(inputEl, onSearchChange) {
  if (!inputEl) return;

  inputEl.addEventListener("input", () => {
    if (typeof onSearchChange === "function") {
      onSearchChange(inputEl.value);
    }
  });
}

export function filterRecipes(recipes, { query = "", category = null } = {}) {
  const normalizedQuery = query.trim().toLowerCase();

  return recipes.filter((recipe) => {
    const matchesCategory = !category || recipe.category === category;
    const matchesQuery =
      !normalizedQuery ||
      (recipe.name || "").toLowerCase().includes(normalizedQuery) ||
      (recipe.ingredients || "").toLowerCase().includes(normalizedQuery) ||
      (recipe.steps || "").toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesQuery;
  });
}