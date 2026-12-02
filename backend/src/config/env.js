import "dotenv/config";

function requireEnv(name) {
  const val = process.env[name];
  if (!val) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return val;
}

export const BOT_TOKEN = requireEnv("BOT_TOKEN");
export const WEBAPP_URL = requireEnv("WEBAPP_URL");
export const ADMINS = requireEnv("ADMIN_ID")
  .split(",")
  .map((x) => x.trim())
  .filter(Boolean)
  .map((x) => Number.parseInt(x, 10))
  .filter((n) => !Number.isNaN(n));

export const DB_PATH = process.env.DB_PATH || "lume.db";
export const TZ = "Asia/Tashkent";
