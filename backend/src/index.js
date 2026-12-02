import { createBot } from "./bot/index.js";
import { startReminderLoop } from "./services/reminderService.js";

const bot = createBot();
const reminderTimer = startReminderLoop(bot.api);

function shutdown() {
  clearInterval(reminderTimer);
  bot.stop();
}

process.once("SIGINT", shutdown);
process.once("SIGTERM", shutdown);

bot.start({
  onStart: () => {
    console.log("Lume studio bot ishga tushdi.");
  },
});
