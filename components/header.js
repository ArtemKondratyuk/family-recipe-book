// components/header.js
export function renderHeader(container) {
  if (!container) return;

  const tgUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
  const familyLabel = tgUser?.first_name
    ? `🧡 Семья · ${tgUser.first_name}`
    : "🧡 Семья Кондратюков";

  container.innerHTML = `
    <div style="max-width: 780px; margin: 0 auto; padding: 18px 16px 4px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px;">
      <div style="display: flex; align-items: center; gap: 12px;">
        <div style="width: 44px; height: 44px; border-radius: 14px; background: var(--accent-color); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 22px;">📖</div>
        <div>
          <h1 style="font-size: 22px; line-height: 1.2;">Семейная Книга Рецептов</h1>
          <p style="font-size: 13px; color: var(--hint-color);">Все любимые блюда семьи в одном месте</p>
        </div>
      </div>
      <span style="background: #fff7ed; color: #c2410c; border: 1px solid #fed7aa; padding: 6px 12px; border-radius: 999px; font-size: 13px; font-weight: 600;">${familyLabel}</span>
    </div>
  `;
}