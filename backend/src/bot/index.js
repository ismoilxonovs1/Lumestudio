import { Bot } from "grammy";
import { BOT_TOKEN } from "../config/env.js";
import { registerCallbackHandlers } from "./handlers/callbacks.js";
import { registerCommands } from "./handlers/commands.js";
import { registerWebAppDataHandler } from "./handlers/webAppData.js";

export function createBot() {
  const bot = new Bot(BOT_TOKEN);

  registerCommands(bot);
  registerWebAppDataHandler(bot);
  registerCallbackHandlers(bot);

  bot.catch((err) => {
    console.error("Bot error:", err);
  });

  return bot;
}
