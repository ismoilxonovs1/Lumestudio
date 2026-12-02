import { ADMINS } from "../../config/env.js";
import { langOf, TX } from "../../config/i18n.js";
import { bookingRepo } from "../../repositories/bookingRepo.js";
import { tashkentDateOffset } from "../../utils/time.js";
import { formatDayList } from "../formatters.js";
import { keyboard } from "../keyboards.js";

async function dayList(ctx, offsetDays) {
  if (!ctx.from || !ADMINS.includes(ctx.from.id)) return;
  const day = tashkentDateOffset(offsetDays);
  const rows = bookingRepo.findActiveByDate(day);
  await ctx.reply(formatDayList(day, rows), { parse_mode: "HTML" });
}

export function registerCommands(bot) {
  bot.command("start", async (ctx) => {
    const lg = langOf(ctx.from?.language_code);
    await ctx.reply(TX[lg].start, {
      parse_mode: "HTML",
      reply_markup: keyboard(lg),
    });
  });

  bot.command("id", async (ctx) => {
    await ctx.reply(`Sizning ID: <code>${ctx.from?.id}</code>`, {
      parse_mode: "HTML",
    });
  });

  bot.command("bugun", async (ctx) => {
    await dayList(ctx, 0);
  });

  bot.command("ertaga", async (ctx) => {
    await dayList(ctx, 1);
  });
}
