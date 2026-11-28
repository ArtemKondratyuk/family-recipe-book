// components/recipeModal.js
export function setupRecipeModal({
  modal,
  contentEl,
  closeBtn,
  editBtn,
  deleteBtn,
  onEdit,
  onDelete
}) {
  let currentRecipe = null;

  const close = () => {
    if (modal) modal.classList.remove("active");
    currentRecipe = null;
  };

  const open = (recipe) => {
    if (!recipe || !modal || !contentEl) return;
    currentRecipe = recipe;

    contentEl.innerHTML = `
      ${recipe.photo ? `<img src="${recipe.photo}" alt="${recipe.name}" style="width: 100%; max-height: 260px; object-fit: cover; border-radius: 14px; margin-bottom: 14px; display: block;" />` : ""}
      <div style="display: flex; justify-content: space-between; font-size: 13px; color: var(--hint-color); margin-bottom: 6px;">
        <span>${recipe.category}</span>
        <span>⏱ ${recipe.time || "30 мин"}</span>
      </div>
      <h2 style="font-size: 22px; margin-bottom: 6px;">${recipe.name}</h2>
      <div style="font-size: 13px; color: var(--accent-color); font-weight: 600; margin-bottom: 14px;">Рецепт от: ${recipe.author || "Семья"}</div>

      <h3 style="font-size: 15px; margin-bottom: 6px;">Ингредиенты</h3>
      <p style="white-space: pre-line; background: var(--surface-color); border: 1px solid var(--border-color); padding: 12px; border-radius: 12px; margin-bottom: 14px; font-size: 14px;">${recipe.ingredients}</p>

      <h3 style="font-size: 15px; margin-bottom: 6px;">Приготовление</h3>
      <p style="white-space: pre-line; background: var(--surface-color); border: 1px solid var(--border-color); padding: 12px; border-radius: 12px; font-size: 14px;">${recipe.steps || "Описание шагов не добавлено."}</p>
    `;

    modal.classList.add("active");
  };

  closeBtn?.addEventListener("click", close);

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  editBtn?.addEventListener("click", () => {
    if (!currentRecipe) return;
    const recipeToEdit = currentRecipe;
    close();
    if (typeof onEdit === "function") {
      onEdit(recipeToEdit);
    }
  });

  deleteBtn?.addEventListener("click", async () => {
    if (!currentRecipe) return;
    const idToDelete = currentRecipe.id;
    close();
    if (typeof onDelete === "function") {
      await onDelete(idToDelete);
    }
  });

  return { open, close };
}