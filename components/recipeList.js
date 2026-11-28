// components/recipeList.js
function formatIngredientsPreview(text = "") {
  const compact = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .join(", ");

  if (compact.length <= 110) return compact;
  return `${compact.slice(0, 110).trimEnd()}…`;
}

export function renderRecipeList(
  container,
  {
    recipes = [],
    query = "",
    activeCategory = null,
    titleEl = null,
    countEl = null,
    resetBtn = null,
    onSelectRecipe
  } = {}
) {
  const trimmedQuery = query.trim();

  if (countEl) {
    countEl.textContent = String(recipes.length);
  }

  if (titleEl) {
    if (trimmedQuery) {
      titleEl.textContent = `Поиск: "${trimmedQuery}"`;
    } else if (activeCategory) {
      titleEl.textContent = `Категория: ${activeCategory}`;
    } else {
      titleEl.textContent = "Все рецепты";
    }
  }

  if (resetBtn) {
    resetBtn.style.display = activeCategory || trimmedQuery ? "inline-flex" : "none";
  }

  if (!container) return;

  if (recipes.length === 0) {
    container.innerHTML = `<p style="color: var(--hint-color);">Рецептов пока нет. Нажмите «Добавить рецепт».</p>`;
    return;
  }

  container.innerHTML = recipes
    .map(
      (r) => `
      <article class="recipe-card" data-id="${r.id}" style="background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 16px; overflow: hidden; cursor: pointer;">
        ${r.photo ? `<img src="${r.photo}" alt="${r.name}" style="width: 100%; height: 170px; object-fit: cover; display: block;" />` : ""}
        <div style="padding: 14px;">
          <div style="display: flex; justify-content: space-between; font-size: 12px; color: var(--hint-color); margin-bottom: 6px;">
            <span>${r.category}</span>
            <span>⏱ ${r.time || "30 мин"}</span>
          </div>
          <h3 style="font-size: 17px; margin-bottom: 6px;">${r.name}</h3>
          <p style="font-size: 14px; color: var(--hint-color); margin-bottom: 10px;">${formatIngredientsPreview(r.ingredients)}</p>
          <div style="font-size: 12px; color: var(--accent-color); font-weight: 600;">Рецепт от: ${r.author || "Семья"}</div>
        </div>
      </article>
    `
    )
    .join("");

  container.querySelectorAll(".recipe-card").forEach((card) => {
    card.addEventListener("click", () => {
      if (typeof onSelectRecipe === "function") {
        onSelectRecipe(card.dataset.id);
      }
    });
  });
}