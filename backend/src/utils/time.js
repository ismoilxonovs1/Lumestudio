const TASHKENT_OFFSET_MS = 5 * 60 * 60 * 1000;

export function parseWhenMs(dateStr, timeStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr) || !/^\d{2}:\d{2}$/.test(timeStr)) {
    throw new Error("Invalid date or time format");
  }
  const [y, m, d] = dateStr.split("-").map(Number);
  const [hh, mm] = timeStr.split(":").map(Number);
  const utc = Date.UTC(y, m - 1, d, hh, mm, 0) - TASHKENT_OFFSET_MS;
  const check = new Date(utc + TASHKENT_OFFSET_MS);
  if (
    check.getUTCFullYear() !== y ||
    check.getUTCMonth() + 1 !== m ||
    check.getUTCDate() !== d ||
    check.getUTCHours() !== hh ||
    check.getUTCMinutes() !== mm
  ) {
    throw new Error("Invalid calendar date or time");
  }
  return utc;
}

export function tashkentDateOffset(offsetDays = 0) {
  const shifted = new Date(Date.now() + TASHKENT_OFFSET_MS + offsetDays * 86400_000);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const d = String(shifted.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function nowTashkentIso() {
  const shifted = new Date(Date.now() + TASHKENT_OFFSET_MS);
  return shifted.toISOString().replace("Z", "+05:00");
}
