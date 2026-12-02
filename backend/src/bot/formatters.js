import { TX } from "../config/i18n.js";

export function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function details(row, lang) {
  return TX[lang].line
    .replace("{service}", escapeHtml(row.service))
    .replace("{master}", escapeHtml(row.master))
    .replace("{date}", escapeHtml(row.date))
    .replace("{time}", escapeHtml(row.time));
}

export function formatText(template, d) {
  return template.replace("{d}", d);
}

export function formatPrice(price) {
  return Number(price || 0)
    .toString()
    .replace(/\B(?=(\d{3})+$)/g, " ");
}

export function formatAdminBookingText(row, username) {
  const tgUser = username ? `@${username}` : "yo‘q";
  return (
    `<b>Yangi bron #${row.id}</b>\n\n` +
    `Mijoz: ${escapeHtml(row.name)}\n` +
    `Telefon: ${escapeHtml(row.phone)}\n` +
    `Telegram: ${escapeHtml(tgUser)}\n\n` +
    `Xizmat: ${escapeHtml(row.service)} (${formatPrice(row.price)} so‘m)\n` +
    `Usta: ${escapeHtml(row.master)}\n` +
    `Kun: ${row.date}, soat ${row.time}`
  );
}

export function formatDayList(day, rows) {
  if (!rows.length) {
    return `${day}: bronlar yo‘q.`;
  }
  const lines = [`<b>${day}</b>, jami ${rows.length} ta\n`];
  for (const r of rows) {
    const st = r.status === "confirmed" ? "tasdiqlangan" : "kutilmoqda";
    lines.push(
      `${r.time}  ${escapeHtml(r.name)}, ${escapeHtml(r.phone)}\n` +
        `     ${escapeHtml(r.service)} (${escapeHtml(r.master)}), ${st}`
    );
  }
  return lines.join("\n");
}

export async function safeSend(api, chatId, text, extra = {}) {
  try {
    await api.sendMessage(chatId, text, { parse_mode: "HTML", ...extra });
  } catch (err) {
    console.error("send failed to", chatId, err);
  }
}
