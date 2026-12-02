const getTg = () => (typeof window !== "undefined" && window.Telegram && window.Telegram.WebApp) || null;

export function initTelegram() {
  const tg = getTg();
  if (tg) {
    tg.ready();
    tg.expand();
  }
  return tg;
}

export function getTelegramUserLang() {
  const tg = getTg();
  return tg?.initDataUnsafe?.user?.language_code || "";
}

export function sendBookingData(payload) {
  const tg = getTg();
  if (!tg) return false;
  tg.sendData(JSON.stringify(payload));
  return true;
}
