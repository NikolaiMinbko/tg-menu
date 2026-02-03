import { privateOnlyBlocker } from '../middleware/privateBlocker.js';
import { PHONE_EMOJIS, replyParams } from '../config.js';

// Обработка текста и стикеров
export const messageHandler = privateOnlyBlocker(ctx => {
  const message = ctx.message;

  if (message.text && PHONE_EMOJIS.some(e => message.text.includes(e))) {
    return ctx.reply('Нажми кнопку, чтобы присоединиться к созвону:', replyParams);
  }

  if (message.sticker && PHONE_EMOJIS.includes(message.sticker.emoji)) {
    return ctx.reply('Нажми кнопку, чтобы присоединиться к созвону:', replyParams);
  }
});
