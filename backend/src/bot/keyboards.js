import { InlineKeyboard, Keyboard } from "grammy";
import { WEBAPP_URL } from "../config/env.js";
import { TX } from "../config/i18n.js";

export function keyboard(lang) {
  return new Keyboard().webApp(TX[lang].btn, WEBAPP_URL).resized();
}

export function adminDecisionKeyboard(bid) {
  return new InlineKeyboard()
    .text("Tasdiqlash", `ok:${bid}`)
    .text("Bekor qilish", `no:${bid}`);
}
