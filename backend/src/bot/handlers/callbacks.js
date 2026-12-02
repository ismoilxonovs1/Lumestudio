import { ADMINS } from "../../config/env.js";
import { TX } from "../../config/i18n.js";
import { bookingRepo } from "../../repositories/bookingRepo.js";
import { details, escapeHtml, formatText, safeSend } from "../formatters.js";
import { keyboard } from "../keyboards.js";

export function registerCallbackHandlers(bot) {
  bot.callbackQuery(/^(ok|no):(\d+)$/, async (ctx) => {
    if (!ctx.from || !ADMINS.includes(ctx.from.id)) {
      await ctx.answerCallbackQuery({ text: "Ruxsat yo‘q", show_alert: true });
      return;
    }

    const act = ctx.match[1];
    const bid = Number.parseInt(ctx.match[2], 10);
    const r = bookingRepo.findById(bid);
    if (!r) {
      await ctx.answerCallbackQuery({ text: "Topilmadi", show_alert: true });
      return;
    }
    if (r.status !== "new") {
      await ctx.answerCallbackQuery({
        text: "Bu bron allaqachon ko‘rib chiqilgan",
        show_alert: true,
      });
      return;
    }

    const status = act === "ok" ? "confirmed" : "cancelled";
    bookingRepo.updateStatus(r.id, status);

    const lg = r.lang === "ru" ? "ru" : "uz";
    await safeSend(
      ctx.api,
      r.tg_id,
      formatText(TX[lg][act === "ok" ? "ok" : "no"], details(r, lg)),
      { reply_markup: keyboard(lg) }
    );

    const mark = act === "ok" ? "Tasdiqlandi" : "Bekor qilindi";
    const originalText = ctx.callbackQuery.message?.text || "";
    const htmlBase = escapeHtml(originalText).replace(
      /^(Yangi bron #\d+)/,
      "<b>$1</b>"
    );
    await ctx.editMessageText(`${htmlBase}\n\n<b>${mark}</b>`, {
      parse_mode: "HTML",
    });
    await ctx.answerCallbackQuery({ text: mark });
  });
}
