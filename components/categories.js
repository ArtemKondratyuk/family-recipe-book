// components/categories.js
export const CATEGORIES = [
  { name: "Завтрак", icon: "🍳" },
  { name: "Обед", icon: "🍲" },
  { name: "Ужин", icon: "🥗" },
  { name: "Выпечка", icon: "🥐" },
  { name: "Десерты", icon: "🍰" },
  { name: "Салаты", icon: "🥒" },
  { name: "На праздник", icon: "🎉" },
  { name: "Эксперименты", icon: "🧪" }
];

export function renderCategories(container, activeCategory, onSelectCategory) {
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat) => {
    const isActive = activeCategory === cat.name ? "active" : "";
    return `
      <button type="button" class="category-card ${isActive}" data-category="${cat.name}">
        <span>${cat.icon}</span>
        <span>${cat.name}</span>
      </button>
    `;
  }).join("");

  container.querySelectorAll(".category-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (typeof onSelectCategory === "function") {
        onSelectCategory(btn.dataset.category);
      }
    });
  });
}