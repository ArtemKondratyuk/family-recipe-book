// components/recipeForm.js
export function setupRecipeForm({
  modal,
  titleEl,
  editIdInput,
  nameInput,
  categorySelect,
  timeInput = null,
  authorInput = null,
  ingredientsInput,
  stepsInput,
  photoFileInput = null,
  photoInput,
  voiceBtn = null,
  openBtn,
  closeBtn,
  cancelBtn = null,
  saveBtn,
  onSave
}) {
  let uploadedPhotoDataUrl = "";

  const close = () => {
    if (modal) modal.classList.remove("active");
  };

  const open = (recipeToEdit = null) => {
    if (!modal) return;

    uploadedPhotoDataUrl = recipeToEdit?.photo || "";

    if (titleEl) {
      titleEl.textContent = recipeToEdit ? "Редактировать рецепт" : "Новый рецепт";
    }
    if (editIdInput) editIdInput.value = recipeToEdit?.id || "";
    if (nameInput) nameInput.value = recipeToEdit?.name || "";
    if (categorySelect) {
      categorySelect.value = recipeToEdit?.category || "Завтрак";
    }
    if (timeInput) timeInput.value = recipeToEdit?.time || "";
    if (authorInput) authorInput.value = recipeToEdit?.author || "";
    if (ingredientsInput) ingredientsInput.value = recipeToEdit?.ingredients || "";
    if (stepsInput) stepsInput.value = recipeToEdit?.steps || "";
    if (photoFileInput) photoFileInput.value = "";
    if (photoInput) {
      photoInput.value =
        recipeToEdit?.photo && !recipeToEdit.photo.startsWith("data:")
          ? recipeToEdit.photo
          : "";
    }

    modal.classList.add("active");
  };

  openBtn?.addEventListener("click", () => open(null));
  closeBtn?.addEventListener("click", close);
  cancelBtn?.addEventListener("click", close);

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) close();
  });

  photoFileInput?.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      uploadedPhotoDataUrl = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });

  voiceBtn?.addEventListener("click", () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Голосовой ввод не поддерживается в этом браузере.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "ru-RU";
    recognition.interimResults = false;

    voiceBtn.textContent = "🎙 Слушаю...";
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (stepsInput) {
        stepsInput.value = stepsInput.value
          ? `${stepsInput.value}\n${transcript}`
          : transcript;
      }
    };
    recognition.onerror = () => {
      alert("Не удалось распознать речь. Проверьте доступ к микрофону.");
    };
    recognition.onend = () => {
      voiceBtn.textContent = "🎤 Надиктовать";
    };

    recognition.start();
  });

  saveBtn?.addEventListener("click", async () => {
    const name = nameInput?.value.trim() || "";
    const category = categorySelect?.value || "Завтрак";
    const time = timeInput?.value.trim() || "30 мин";
    const author = authorInput?.value.trim() || "Семья";
    const ingredients = ingredientsInput?.value.trim() || "";
    const steps = stepsInput?.value.trim() || "";
    const photo = photoInput?.value.trim() || uploadedPhotoDataUrl || "";
    const existingId = editIdInput?.value.trim() || "";

    if (!name || !ingredients) {
      alert("Заполните название и ингредиенты.");
      return;
    }

    const originalText = saveBtn.textContent;
    saveBtn.disabled = true;
    saveBtn.textContent = "Сохранение...";

    try {
      if (typeof onSave === "function") {
        await onSave(
          { name, category, time, author, ingredients, steps, photo },
          existingId || null
        );
      }
      close();
    } finally {
      saveBtn.disabled = false;
      saveBtn.textContent = originalText;
    }
  });

  return {
    openForEdit(recipe) {
      open(recipe);
    },
    close
  };
}