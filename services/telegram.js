// services/telegram.js
export function initTelegramApp() {
  const tg = window.Telegram?.WebApp;

  if (!tg) {
    return {
      isTelegram: false,
      user: null,
      tg: null
    };
  }

  tg.ready();
  tg.expand();

  try {
    tg.setHeaderColor?.("bg_color");
  } catch (_) {}

  try {
    tg.setBottomBarColor?.("#ffffff");
  } catch (_) {}

  return {
    isTelegram: true,
    user: tg.initDataUnsafe?.user || null,
    tg
  };
}