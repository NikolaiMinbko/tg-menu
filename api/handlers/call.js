import { privateOnlyBlocker } from '../middleware/privateBlocker.js';
import { replyParams } from '../config.js';

// Обработка команды /call
export const callHandler = privateOnlyBlocker(ctx => {
  ctx.reply('Нажми кнопку, чтобы присоединиться к созвону:', replyParams);
});
