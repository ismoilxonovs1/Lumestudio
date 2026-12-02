import { TX } from "../config/i18n.js";
import { bookingRepo } from "../repositories/bookingRepo.js";
import { details, formatText, safeSend } from "../bot/formatters.js";
import { parseWhenMs } from "../utils/time.js";

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

export async function checkReminders(api) {
  try {
    const now = Date.now();
    const rows = bookingRepo.findAllActive();
    for (const r of rows) {
      const leftMs = parseWhenMs(r.date, r.time) - now;
      if (leftMs <= 0) continue;

      const lg = r.lang === "ru" ? "ru" : "uz";
      if (!r.rem_hour && leftMs <= HOUR_MS) {
        bookingRepo.markHourReminded(r.id);
        await safeSend(api, r.tg_id, formatText(TX[lg].rhour, details(r, lg)));
      } else if (!r.rem_day && leftMs <= DAY_MS) {
        bookingRepo.markDayReminded(r.id);
        await safeSend(api, r.tg_id, formatText(TX[lg].rday, details(r, lg)));
      }
    }
  } catch (err) {
    console.error("reminder loop", err);
  }
}

export function startReminderLoop(api) {
  checkReminders(api);
  return setInterval(() => {
    checkReminders(api);
  }, 60_000);
}
