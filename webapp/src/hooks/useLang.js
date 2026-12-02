import { useEffect, useState } from "react";
import { getTelegramUserLang } from "../services/telegram";

function detectInitialLang() {
  try {
    const saved = localStorage.getItem("lume_lang");
    if (saved === "uz" || saved === "ru") return saved;
    const tl = getTelegramUserLang();
    if ((tl || navigator.language || "").indexOf("ru") === 0) return "ru";
  } catch {
    // ignore storage errors
  }
  return "uz";
}

export function useLang() {
  const [lang, setLangState] = useState(detectInitialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (nextLang) => {
    setLangState(nextLang);
    try {
      localStorage.setItem("lume_lang", nextLang);
    } catch {
      // ignore storage errors
    }
  };

  return { lang, setLang, k: lang === "ru" ? 1 : 0 };
}
