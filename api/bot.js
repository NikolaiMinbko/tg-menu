import { Telegraf } from 'telegraf';
import { startHandler } from './handlers/start.js';
import { callHandler } from './handlers/call.js';
import { messageHandler } from './handlers/message.js';

const bot = new Telegraf(process.env.BOT_TOKEN);

// Регистрация обработчиков
bot.start(startHandler);
bot.command('call', callHandler);
bot.on(['text', 'sticker'], messageHandler);

// Обработчик для Serverless/Next.js API route
export default async function handler(req, res) {
  try {
    await bot.handleUpdate(req.body);
    res.status(200).send('OK');
  } catch (err) {
    console.error('Ошибка в handler:', err);
    res.status(500).send('Ошибка сервера');
  }
}
