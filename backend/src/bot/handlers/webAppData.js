import { ADMINS } from "../../config/env.js";
import { TX } from "../../config/i18n.js";
import { bookingRepo } from "../../repositories/bookingRepo.js";
import { nowTashkentIso, parseWhenMs } from "../../utils/time.js";
import {
  details,
  formatAdminBookingText,
  formatText,
  safeSend,
} from "../formatters.js";
import { adminDecisionKeyboard, keyboard } from "../keyboards.js";

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

export function registerWebAppDataHandler(bot) {
  bot.on("message:web_app_data", async (ctx) => {
    let parsed;
    let whenMs;
    try {
      const d = JSON.parse(ctx.message.web_app_data.data);
      if (
        d == null ||
        d.name === undefined ||
        d.phone === undefined ||
        d.service === undefined ||
        d.master === undefined ||
        d.date === undefined ||
        d.time === undefined
      ) {
        throw new Error("Missing fields");
      }

      const lg = d.lang === "ru" ? "ru" : "uz";
      const price = Number.parseInt(d.price ?? 0, 10);
      if (Number.isNaN(price)) {
        throw new Error("Invalid price");
      }

      const dateStr = String(d.date);
      const timeStr = String(d.time);
      whenMs = parseWhenMs(dateStr, timeStr);

      parsed = {
        tg_id: ctx.from.id,
        name: String(d.name).slice(0, 80),
        phone: String(d.phone).slice(0, 30),
        service: String(d.service).slice(0, 120),
        price,
        master: String(d.master).slice(0, 40),
        date: dateStr,
        time: timeStr,
        lang: lg,
      };
    } catch {
      await ctx.reply("Ma’lumotni o‘qib bo‘lmadi / Не удалось прочитать данные.");
      return;
    }

    const leftMs = whenMs - Date.now();
    const r = bookingRepo.create({
      ...parsed,
      rem_day: leftMs <= DAY_MS ? 1 : 0,
      rem_hour: leftMs <= HOUR_MS ? 1 : 0,
      created: nowTashkentIso(),
    });

    const lg = parsed.lang;
    await ctx.reply(formatText(TX[lg].got, details(r, lg)), {
      parse_mode: "HTML",
      reply_markup: keyboard(lg),
    });

    const adminText = formatAdminBookingText(r, ctx.from?.username);
    const kb = adminDecisionKeyboard(r.id);
    for (const adminId of ADMINS) {
      await safeSend(ctx.api, adminId, adminText, { reply_markup: kb });
    }
  });
}
