import { privateOnlyBlocker } from '../middleware/privateBlocker.js';

// Обработка команды /start
export const startHandler = privateOnlyBlocker(ctx => {
  ctx.reply('Привет! Используй команду /call или Phone Emoji чтобы получить кнопку для созвона.');
});
