import { privateReplies } from '../config.js';

// Проверка на приватный чат
export const isPrivate = (ctx) => ctx.chat?.type === 'private';

// Ответ с мемным сообщением в ЛС
const replyInPrivate = (ctx) => {
  const randomReply = privateReplies[Math.floor(Math.random() * privateReplies.length)];
  return ctx.reply(randomReply);
};

// Middleware, который блокирует работу в личке
export const privateOnlyBlocker = (handler) => (ctx) => {
  if (isPrivate(ctx)) {
    return replyInPrivate(ctx);
  }
  return handler(ctx);
};
