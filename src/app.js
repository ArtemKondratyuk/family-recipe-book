// src/app.js
import { initTelegramApp } from "../services/telegram.js";
import {
  fetchRecipes,
  addRecipe,
  updateRecipe,
  deleteRecipe
} from "../services/firebase.js";
import { renderHeader } from "../components/header.js";
import { renderCategories } from "../components/categories.js";
import { setupSearch, filterRecipes } from "../components/search.js";
import { renderRecipeList } from "../components/recipeList.js";
import { setupRecipeModal } from "../components/recipeModal.js";
import { setupRecipeForm } from "../components/recipeForm.js";

const { user: tgUser } = initTelegramApp();

const appHeaderEl = document.getElementById("appHeader");
const categoriesGridEl = document.getElementById("categoriesGrid");
const searchInputEl = document.getElementById("searchInput");
const listTitleEl = document.getElementById("listTitle");
const recipeCountEl = document.getElementById("recipeCount");
const resetFilterBtn = document.getElementById("resetFilterBtn");
const recipeListEl = document.getElementById("recipeList");

let recipes = [];
let activeCategory = null;

function refreshView() {
  const query = searchInputEl?.value || "";
  const filtered = filterRecipes(recipes, {
    query,
    category: activeCategory
  });

  renderRecipeList(recipeListEl, {
    recipes: filtered,
    query,
    activeCategory,
    titleEl: listTitleEl,
    countEl: recipeCountEl,
    resetBtn: resetFilterBtn,
    onSelectRecipe: (id) => {
      const found = recipes.find((r) => r.id === id);
      if (found) detailModal.open(found);
    }
  });
}

function handleCategoryClick(catName) {
  activeCategory = activeCategory === catName ? null : catName;
  if (searchInputEl) searchInputEl.value = "";
  renderCategories(categoriesGridEl, activeCategory, handleCategoryClick);
  refreshView();
}

const detailModal = setupRecipeModal({
  modal: document.getElementById("detail-modal"),
  contentEl: document.getElementById("detailContent"),
  closeBtn: document.getElementById("closeDetailBtn"),
  editBtn: document.getElementById("editRecipeBtn"),
  deleteBtn: document.getElementById("deleteRecipeBtn"),
  onEdit: (recipe) => recipeForm.openForEdit(recipe),
  onDelete: async (id) => {
    try {
      await deleteRecipe(id);
      recipes = recipes.filter((r) => r.id !== id);
      refreshView();
    } catch (err) {
      console.error(err);
      alert("Не вдалося видалити рецепт із хмари.");
    }
  }
});

const recipeForm = setupRecipeForm({
  modal: document.getElementById("form-modal"),
  titleEl: document.getElementById("formTitle"),
  editIdInput: document.getElementById("editIndex"),
  nameInput: document.getElementById("recipeName"),
  categorySelect: document.getElementById("recipeCategory"),
  timeInput: document.getElementById("recipeTime"),
  authorInput: document.getElementById("recipeAuthor"),
  ingredientsInput: document.getElementById("recipeIngredients"),
  stepsInput: document.getElementById("recipeSteps"),
  photoFileInput: document.getElementById("recipePhotoFile"),
  photoInput: document.getElementById("recipePhoto"),
  voiceBtn: document.getElementById("voiceStepsBtn"),
  openBtn: document.getElementById("openAddFormBtn"),
  closeBtn: document.getElementById("closeFormBtn"),
  cancelBtn: document.getElementById("cancelFormBtn"),
  saveBtn: document.getElementById("saveRecipeBtn"),
  onSave: async (recipeData, editId) => {
    try {
      if (editId) {
        await updateRecipe(editId, recipeData);
        recipes = recipes.map((r) =>
          r.id === editId ? { ...r, ...recipeData } : r
        );
      } else {
        const created = await addRecipe(recipeData);
        recipes.unshift(created);
      }
      refreshView();
    } catch (err) {
      console.error(err);
      alert("Помилка при збереженні рецепта в Firebase.");
    }
  }
});

renderHeader(appHeaderEl, tgUser);
renderCategories(categoriesGridEl, activeCategory, handleCategoryClick);

setupSearch(searchInputEl, () => {
  activeCategory = null;
  renderCategories(categoriesGridEl, activeCategory, handleCategoryClick);
  refreshView();
});

resetFilterBtn?.addEventListener("click", () => {
  activeCategory = null;
  if (searchInputEl) searchInputEl.value = "";
  renderCategories(categoriesGridEl, activeCategory, handleCategoryClick);
  refreshView();
});

async function init() {
  if (recipeListEl) {
    recipeListEl.innerHTML = `<p style="color: var(--hint-color);">Завантаження рецептів із хмари...</p>`;
  }

  try {
    recipes = await fetchRecipes();
    refreshView();
  } catch (err) {
    console.error(err);
    if (recipeListEl) {
      recipeListEl.innerHTML = `<p style="color: #dc2626;">Не вдалося завантажити рецепти з бази даних.</p>`;
    }
  }
}

init();