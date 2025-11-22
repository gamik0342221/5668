// Главный файл бота
import { Bot, session } from 'grammy';
import { conversations, createConversation } from '@grammyjs/conversations';
import { hydrate } from '@grammyjs/hydrate';
import type { Context, SessionData } from './bot-context';
import { db } from './db';
import { mainMenu, adminMenu, subscriptionMenu } from './bot-menus';
import { checkAndSetInitialAdmin } from './init-admin';
import {
  viewAccounts,
  addAccount,
  createBroadcast,
  viewBroadcasts,
  subscription,
  buySubscription,
  adminStats,
  confirmPayment,
  adminBroadcast,
  adminPayments,
} from './bot-conversations';

export function createBot(token: string) {
  const bot = new Bot<Context>(token);

  // Middleware
  bot.use(hydrate());
  
  bot.use(
    session({
      initial: (): SessionData => ({ tempData: {} }),
    })
  );

  bot.use(conversations());

  // Регистрация диалогов
  bot.use(createConversation(viewAccounts));
  bot.use(createConversation(addAccount));
  bot.use(createConversation(createBroadcast));
  bot.use(createConversation(viewBroadcasts));
  bot.use(createConversation(subscription));
  bot.use(createConversation(buySubscription));
  bot.use(createConversation(adminStats));
  bot.use(createConversation(confirmPayment));
  bot.use(createConversation(adminBroadcast));
  bot.use(createConversation(adminPayments));

  // Регистрация меню
  bot.use(mainMenu);
  bot.use(adminMenu);
  bot.use(subscriptionMenu);

  // Middleware для проверки пользователя
  bot.use(async (ctx, next) => {
    if (!ctx.from) return;

    let user = await db.getUser(ctx.from.id);
    
    if (!user) {
      // Создаем нового пользователя
      user = await db.createUser({
        telegramId: ctx.from.id,
        username: ctx.from.username,
        firstName: ctx.from.first_name,
        lastName: ctx.from.last_name,
        subscription: {
          active: false,
        },
        isAdmin: false,
      });

      // Проверяем, является ли пользователь администратором
      await checkAndSetInitialAdmin(ctx.from.id);
      user = await db.getUser(ctx.from.id) || user;
    }

    ctx.session.user = user;
    await next();
  });

  // Команда /start
  bot.command('start', async (ctx) => {
    const user = ctx.session.user;
    
    const welcomeText = user?.isAdmin
      ? `👋 Добро пожаловать, ${user?.firstName || 'Администратор'}!\n\n` +
        '⚡️ У вас есть права администратора.\n\n'
      : `👋 Добро пожаловать, ${user?.firstName || 'пользователь'}!\n\n`;

    await ctx.reply(
      welcomeText +
      '🤖 Я бот для массовой рассылки сообщений через ваши Telegram аккаунты.\n\n' +
      '<b>Возможности:</b>\n' +
      '• Добавление нескольких Telegram аккаунтов\n' +
      '• Рассылка сообщений в группы и каналы\n' +
      '• Управление рассылками\n' +
      '• Статистика отправленных сообщений\n\n' +
      '💡 Используйте кнопки меню для начала работы.',
      { 
        parse_mode: 'HTML',
        reply_markup: mainMenu,
      }
    );
  });

  // Команда /admin
  bot.command('admin', async (ctx) => {
    const user = ctx.session.user;
    
    if (!user?.isAdmin) {
      await ctx.reply('❌ У вас нет прав администратора.');
      return;
    }

    await ctx.reply(
      '⚙️ <b>Панель администратора</b>\n\n' +
      'Выберите действие:',
      { 
        parse_mode: 'HTML',
        reply_markup: adminMenu,
      }
    );
  });

  // Команда /menu
  bot.command('menu', async (ctx) => {
    await ctx.reply('📋 Главное меню:', { reply_markup: mainMenu });
  });

  // Команда /subscription
  bot.command('subscription', async (ctx) => {
    const user = ctx.session.user;
    const activeSub = user?.telegramId ? await db.getUserActiveSubscription(user.telegramId) : null;

    let text = '💳 <b>Ваша подписка</b>\n\n';

    if (user?.subscription.active && activeSub) {
      const plan = activeSub.plan;
      text += `✅ Активна\n`;
      text += `📦 Тариф: ${plan}\n`;
      text += `📅 Действует до: ${activeSub.expiresAt?.toLocaleDateString()}\n\n`;
    } else {
      text += '❌ Подписка не активна\n\n';
    }

    await ctx.reply(text, { 
      parse_mode: 'HTML',
      reply_markup: subscriptionMenu,
    });
  });

  // Команда /help
  bot.command('help', async (ctx) => {
    await ctx.reply(
      '📖 <b>Инструкция по использованию бота:</b>\n\n' +
      '1️⃣ <b>Добавление аккаунта:</b>\n' +
      '   • Получите API ID и API Hash на https://my.telegram.org\n' +
      '   • Добавьте аккаунт через меню\n' +
      '   • Введите код подтверждения из SMS\n\n' +
      '2️⃣ <b>Создание рассылки:</b>\n' +
      '   • Выберите аккаунты для рассылки\n' +
      '   • Укажите целевые группы/каналы\n' +
      '   • Напишите текст сообщения\n' +
      '   • Запустите рассылку\n\n' +
      '3️⃣ <b>Подписка:</b>\n' +
      '   • Выберите подходящий тариф\n' +
      '   • Оплатите через СБП\n' +
      '   • Подписка активируется автоматически\n\n' +
      '❓ По вопросам: @support\n\n' +
      '<b>Команды:</b>\n' +
      '/start - Запуск бота\n' +
      '/menu - Главное меню\n' +
      '/subscription - Управление подпиской\n' +
      '/help - Эта справка',
      { parse_mode: 'HTML' }
    );
  });

  // Команда /id (узнать свой Telegram ID)
  bot.command('id', async (ctx) => {
    await ctx.reply(
      `ℹ️ <b>Ваша информация:</b>\n\n` +
      `ID: <code>${ctx.from?.id}</code>\n` +
      `Username: ${ctx.from?.username ? '@' + ctx.from.username : 'не установлен'}\n` +
      `Имя: ${ctx.from?.first_name || 'не указано'}`,
      { parse_mode: 'HTML' }
    );
  });

  // Обработка ошибок
  bot.catch((err) => {
    console.error('Bot error:', err);
  });

  return bot;
}
