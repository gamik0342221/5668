// Меню для бота
import { Menu } from '@grammyjs/menu';
import type { Context } from './bot-context';
import { SUBSCRIPTION_PLANS } from './types';

// Главное меню
export const mainMenu = new Menu<Context>('main-menu')
  .text('📊 Мои аккаунты', async (ctx) => {
    await ctx.conversation.enter('viewAccounts');
  })
  .text('➕ Добавить аккаунт', async (ctx) => {
    await ctx.conversation.enter('addAccount');
  })
  .row()
  .text('📨 Создать рассылку', async (ctx) => {
    await ctx.conversation.enter('createBroadcast');
  })
  .text('📋 Мои рассылки', async (ctx) => {
    await ctx.conversation.enter('viewBroadcasts');
  })
  .row()
  .text('💳 Подписка', async (ctx) => {
    await ctx.conversation.enter('subscription');
  })
  .text('ℹ️ Помощь', async (ctx) => {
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
      '❓ По вопросам: @support',
      { parse_mode: 'HTML' }
    );
  });

// Админ меню
export const adminMenu = new Menu<Context>('admin-menu')
  .text('👥 Статистика пользователей', async (ctx) => {
    await ctx.conversation.enter('adminStats');
  })
  .text('💰 Платежи', async (ctx) => {
    await ctx.conversation.enter('adminPayments');
  })
  .row()
  .text('✅ Подтвердить оплату', async (ctx) => {
    await ctx.conversation.enter('confirmPayment');
  })
  .text('📢 Рассылка всем', async (ctx) => {
    await ctx.conversation.enter('adminBroadcast');
  })
  .row()
  .text('◀️ Назад', async (ctx) => {
    await ctx.reply('Главное меню:', { reply_markup: mainMenu });
  });

// Меню подписки
export const subscriptionMenu = new Menu<Context>('subscription-menu')
  .text('🟢 Базовый - 1000₽', async (ctx) => {
    await ctx.conversation.enter('buySubscription', { initial: 'basic' });
  })
  .row()
  .text('🟡 Премиум - 3000₽', async (ctx) => {
    await ctx.conversation.enter('buySubscription', { initial: 'premium' });
  })
  .row()
  .text('🔴 Безлимит - 7000₽', async (ctx) => {
    await ctx.conversation.enter('buySubscription', { initial: 'unlimited' });
  })
  .row()
  .text('◀️ Назад', async (ctx) => {
    await ctx.reply('Главное меню:', { reply_markup: mainMenu });
  });

// Функция для отображения информации о тарифах
export function getSubscriptionPlansText(): string {
  return (
    '💳 <b>Доступные тарифы:</b>\n\n' +
    '🟢 <b>Базовый - 1000₽/месяц</b>\n' +
    `   • До ${SUBSCRIPTION_PLANS.basic.accountsLimit} аккаунтов\n` +
    `   • До ${SUBSCRIPTION_PLANS.basic.messagesPerDay} сообщений/день\n\n` +
    '🟡 <b>Премиум - 3000₽/месяц</b>\n' +
    `   • До ${SUBSCRIPTION_PLANS.premium.accountsLimit} аккаунтов\n` +
    `   • До ${SUBSCRIPTION_PLANS.premium.messagesPerDay} сообщений/день\n\n` +
    '🔴 <b>Безлимит - 7000₽/месяц</b>\n' +
    `   • До ${SUBSCRIPTION_PLANS.unlimited.accountsLimit} аккаунтов\n` +
    `   • До ${SUBSCRIPTION_PLANS.unlimited.messagesPerDay} сообщений/день\n\n` +
    'Выберите подходящий тариф:'
  );
}
