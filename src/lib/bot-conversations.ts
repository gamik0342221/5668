// Диалоги бота
import type { Conversation } from '@grammyjs/conversations';
import type { Context } from './bot-context';
import { db } from './db';
import { createTelegramSession, telegramClientManager } from './telegram-client';
import { SUBSCRIPTION_PLANS } from './types';
import { mainMenu, adminMenu, getSubscriptionPlansText } from './bot-menus';

// Просмотр аккаунтов
export async function viewAccounts(conversation: Conversation<Context>, ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  const accounts = await db.getUserAccounts(userId);

  if (accounts.length === 0) {
    await ctx.reply('У вас пока нет добавленных аккаунтов.\n\nИспользуйте "➕ Добавить аккаунт" в меню.');
    return;
  }

  let text = '📊 <b>Ваши аккаунты:</b>\n\n';
  accounts.forEach((acc, idx) => {
    const status = acc.isActive ? '✅' : '❌';
    text += `${idx + 1}. ${status} ${acc.phoneNumber}\n`;
    text += `   Добавлен: ${acc.addedAt.toLocaleDateString()}\n`;
    if (acc.lastUsed) {
      text += `   Последнее использование: ${acc.lastUsed.toLocaleDateString()}\n`;
    }
    text += '\n';
  });

  await ctx.reply(text, { parse_mode: 'HTML' });
}

// Добавление аккаунта
export async function addAccount(conversation: Conversation<Context>, ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  const user = await db.getUser(userId);
  if (!user?.subscription.active) {
    await ctx.reply('❌ Для добавления аккаунтов необходима активная подписка.');
    return;
  }

  const accounts = await db.getUserAccounts(userId);
  const activeSub = await db.getUserActiveSubscription(userId);
  const plan = activeSub?.plan || 'basic';
  const limit = SUBSCRIPTION_PLANS[plan].accountsLimit;

  if (accounts.length >= limit) {
    await ctx.reply(`❌ Достигнут лимит аккаунтов для вашего тарифа (${limit}).\n\nОбновите подписку для добавления большего количества аккаунтов.`);
    return;
  }

  await ctx.reply(
    '📱 <b>Добавление аккаунта</b>\n\n' +
    'Для добавления аккаунта вам потребуется:\n' +
    '1. API ID и API Hash (получите на https://my.telegram.org)\n' +
    '2. Номер телефона аккаунта\n' +
    '3. Код подтверждения из SMS\n\n' +
    'Введите API ID:',
    { parse_mode: 'HTML' }
  );

  const apiIdMsg = await conversation.wait();
  const apiId = apiIdMsg.message?.text;
  if (!apiId) {
    await ctx.reply('❌ Неверный формат. Попробуйте снова.');
    return;
  }

  await ctx.reply('Введите API Hash:');
  const apiHashMsg = await conversation.wait();
  const apiHash = apiHashMsg.message?.text;
  if (!apiHash) {
    await ctx.reply('❌ Неверный формат. Попробуйте снова.');
    return;
  }

  await ctx.reply('Введите номер телефона (например, +79991234567):');
  const phoneMsg = await conversation.wait();
  const phoneNumber = phoneMsg.message?.text;
  if (!phoneNumber) {
    await ctx.reply('❌ Неверный формат. Попробуйте снова.');
    return;
  }

  await ctx.reply('Код подтверждения будет отправлен на ваш телефон.\n\nВведите код подтверждения:');
  const codeMsg = await conversation.wait();
  const phoneCode = codeMsg.message?.text;
  if (!phoneCode) {
    await ctx.reply('❌ Неверный формат. Попробуйте снова.');
    return;
  }

  await ctx.reply('⏳ Подключаемся к аккаунту...');

  try {
    const sessionString = await createTelegramSession(apiId, apiHash, phoneNumber, phoneCode);

    const accountId = `acc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    await db.createAccount({
      id: accountId,
      userId,
      phoneNumber,
      sessionString,
      apiId,
      apiHash,
      isActive: true,
    });

    await ctx.reply('✅ Аккаунт успешно добавлен!');
  } catch (error) {
    console.error('Error adding account:', error);
    await ctx.reply('❌ Ошибка при добавлении аккаунта. Проверьте введенные данные и попробуйте снова.');
  }
}

// Создание рассылки
export async function createBroadcast(conversation: Conversation<Context>, ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  const user = await db.getUser(userId);
  if (!user?.subscription.active) {
    await ctx.reply('❌ Для создания рассылок необходима активная подписка.');
    return;
  }

  const accounts = await db.getUserAccounts(userId);
  if (accounts.length === 0) {
    await ctx.reply('❌ У вас нет добавленных аккаунтов. Добавьте хотя бы один аккаунт для рассылки.');
    return;
  }

  await ctx.reply(
    '📨 <b>Создание рассылки</b>\n\n' +
    'Введите текст сообщения для рассылки:',
    { parse_mode: 'HTML' }
  );

  const textMsg = await conversation.wait();
  const messageText = textMsg.message?.text;
  if (!messageText) {
    await ctx.reply('❌ Текст сообщения не может быть пустым.');
    return;
  }

  await ctx.reply(
    'Введите ID или username целевых групп/каналов через запятую.\n\n' +
    'Например: @channel1, @group2, -1001234567890'
  );

  const targetsMsg = await conversation.wait();
  const targetsText = targetsMsg.message?.text;
  if (!targetsText) {
    await ctx.reply('❌ Необходимо указать хотя бы одну цель.');
    return;
  }

  const targetGroups = targetsText.split(',').map(t => t.trim()).filter(t => t);

  const broadcastId = `broadcast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  await db.createBroadcast({
    id: broadcastId,
    userId,
    text: messageText,
    targetGroups,
    accountIds: accounts.filter(a => a.isActive).map(a => a.id),
    status: 'pending',
    sentCount: 0,
    failedCount: 0,
  });

  await ctx.reply(
    '✅ Рассылка создана!\n\n' +
    `📊 Аккаунтов: ${accounts.filter(a => a.isActive).length}\n` +
    `📍 Целей: ${targetGroups.length}\n\n` +
    'Начать рассылку? (да/нет)'
  );

  const confirmMsg = await conversation.wait();
  const confirm = confirmMsg.message?.text?.toLowerCase();

  if (confirm === 'да' || confirm === 'yes') {
    await ctx.reply('⏳ Рассылка началась...');

    await db.updateBroadcast(broadcastId, { status: 'in_progress' });

    const activeAccounts = accounts.filter(a => a.isActive);
    const result = await telegramClientManager.sendBroadcast(
      activeAccounts,
      targetGroups,
      messageText,
      async (sent, failed) => {
        await db.updateBroadcast(broadcastId, { sentCount: sent, failedCount: failed });
      }
    );

    await db.updateBroadcast(broadcastId, {
      status: 'completed',
      sentCount: result.sent,
      failedCount: result.failed,
      completedAt: new Date(),
    });

    await ctx.reply(
      '✅ Рассылка завершена!\n\n' +
      `📤 Отправлено: ${result.sent}\n` +
      `❌ Ошибок: ${result.failed}`
    );
  } else {
    await ctx.reply('Рассылка отменена.');
  }
}

// Просмотр рассылок
export async function viewBroadcasts(conversation: Conversation<Context>, ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  const broadcasts = await db.getUserBroadcasts(userId);

  if (broadcasts.length === 0) {
    await ctx.reply('У вас пока нет созданных рассылок.');
    return;
  }

  let text = '📋 <b>Ваши рассылки:</b>\n\n';
  broadcasts.slice(-10).reverse().forEach((broadcast, idx) => {
    const statusEmoji = broadcast.status === 'completed' ? '✅' : 
                       broadcast.status === 'in_progress' ? '⏳' : 
                       broadcast.status === 'failed' ? '❌' : '⏸';
    
    text += `${statusEmoji} <b>Рассылка #${broadcasts.length - idx}</b>\n`;
    text += `   Создана: ${broadcast.createdAt.toLocaleString()}\n`;
    text += `   Статус: ${broadcast.status}\n`;
    text += `   Отправлено: ${broadcast.sentCount}, Ошибок: ${broadcast.failedCount}\n`;
    text += `   Текст: ${broadcast.text.substring(0, 50)}${broadcast.text.length > 50 ? '...' : ''}\n\n`;
  });

  await ctx.reply(text, { parse_mode: 'HTML' });
}

// Подписка
export async function subscription(conversation: Conversation<Context>, ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  const user = await db.getUser(userId);
  const activeSub = await db.getUserActiveSubscription(userId);

  let text = '💳 <b>Ваша подписка</b>\n\n';

  if (user?.subscription.active && activeSub) {
    const plan = SUBSCRIPTION_PLANS[activeSub.plan];
    text += `✅ Активна\n`;
    text += `📦 Тариф: ${plan.name}\n`;
    text += `📅 Действует до: ${activeSub.expiresAt?.toLocaleDateString()}\n\n`;
  } else {
    text += '❌ Подписка не активна\n\n';
  }

  text += getSubscriptionPlansText();

  await ctx.reply(text, { parse_mode: 'HTML' });
}

// Покупка подписки
export async function buySubscription(conversation: Conversation<Context>, ctx: Context) {
  const userId = ctx.from?.id;
  if (!userId) return;

  await ctx.reply('Выберите тариф:\n\n1. Базовый - 1000₽\n2. Премиум - 3000₽\n3. Безлимит - 7000₽\n\nВведите номер тарифа (1, 2 или 3):');

  const planMsg = await conversation.wait();
  const planNum = planMsg.message?.text;

  let plan: 'basic' | 'premium' | 'unlimited';
  switch (planNum) {
    case '1':
      plan = 'basic';
      break;
    case '2':
      plan = 'premium';
      break;
    case '3':
      plan = 'unlimited';
      break;
    default:
      await ctx.reply('❌ Неверный номер тарифа.');
      return;
  }

  const planDetails = SUBSCRIPTION_PLANS[plan];
  const subscriptionId = `sub_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const paymentId = `pay_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

  await db.createSubscription({
    id: subscriptionId,
    userId,
    plan,
    amount: planDetails.price,
    paymentMethod: 'sbp',
    status: 'pending',
  });

  // В реальной системе здесь должна быть интеграция с платежной системой СБП
  const sbpLink = `https://qr.nspk.ru/pay?bank=100000000111&sum=${planDetails.price * 100}&cur=RUB&crc=1234`;

  await db.createPayment({
    id: paymentId,
    userId,
    amount: planDetails.price,
    subscriptionId,
    status: 'pending',
    sbpLink,
  });

  await ctx.reply(
    `💳 <b>Оплата подписки "${planDetails.name}"</b>\n\n` +
    `Сумма: ${planDetails.price}₽\n` +
    `Срок: ${planDetails.duration} дней\n\n` +
    `<b>Инструкция по оплате:</b>\n` +
    `1. Откройте приложение вашего банка\n` +
    `2. Перейдите по ссылке ниже или отсканируйте QR-код\n` +
    `3. Подтвердите платеж\n\n` +
    `🔗 Ссылка для оплаты:\n${sbpLink}\n\n` +
    `После оплаты отправьте скриншот чека в этот чат или напишите "оплачено".\n\n` +
    `ID платежа: <code>${paymentId}</code>`,
    { parse_mode: 'HTML' }
  );
}

// Админ статистика
export async function adminStats(conversation: Conversation<Context>, ctx: Context) {
  if (!ctx.from?.id) return;
  
  const user = await db.getUser(ctx.from.id);
  if (!user?.isAdmin) {
    await ctx.reply('❌ Недостаточно прав.');
    return;
  }

  const users = await db.getAllUsers();
  const activeUsers = users.filter(u => u.subscription.active);

  await ctx.reply(
    '📊 <b>Статистика</b>\n\n' +
    `👥 Всего пользователей: ${users.length}\n` +
    `✅ С активной подпиской: ${activeUsers.length}\n` +
    `❌ Без подписки: ${users.length - activeUsers.length}`,
    { parse_mode: 'HTML' }
  );
}

// Подтверждение оплаты админом
export async function confirmPayment(conversation: Conversation<Context>, ctx: Context) {
  if (!ctx.from?.id) return;
  
  const user = await db.getUser(ctx.from.id);
  if (!user?.isAdmin) {
    await ctx.reply('❌ Недостаточно прав.');
    return;
  }

  await ctx.reply('Введите ID платежа для подтверждения:');

  const paymentIdMsg = await conversation.wait();
  const paymentId = paymentIdMsg.message?.text;
  if (!paymentId) return;

  const payment = await db.getPayment(paymentId);
  if (!payment) {
    await ctx.reply('❌ Платеж не найден.');
    return;
  }

  const subscription = await db.getSubscription(payment.subscriptionId);
  if (!subscription) {
    await ctx.reply('❌ Подписка не найдена.');
    return;
  }

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + SUBSCRIPTION_PLANS[subscription.plan].duration);

  await db.updatePayment(paymentId, {
    status: 'completed',
    completedAt: new Date(),
  });

  await db.updateSubscription(subscription.id, {
    status: 'paid',
    paidAt: new Date(),
    expiresAt,
  });

  await db.updateUser(payment.userId, {
    subscription: {
      active: true,
      expiresAt,
      plan: subscription.plan,
    },
  });

  await ctx.reply(`✅ Платеж ${paymentId} подтвержден. Подписка активирована.`);
}

// Админ рассылка
export async function adminBroadcast(conversation: Conversation<Context>, ctx: Context) {
  if (!ctx.from?.id) return;
  
  const user = await db.getUser(ctx.from.id);
  if (!user?.isAdmin) {
    await ctx.reply('❌ Недостаточно прав.');
    return;
  }

  await ctx.reply('📢 Введите текст сообщения для рассылки всем пользователям:');

  const textMsg = await conversation.wait();
  const text = textMsg.message?.text;
  if (!text) return;

  const users = await db.getAllUsers();

  await ctx.reply(`Отправить сообщение ${users.length} пользователям? (да/нет)`);

  const confirmMsg = await conversation.wait();
  const confirm = confirmMsg.message?.text?.toLowerCase();

  if (confirm === 'да' || confirm === 'yes') {
    let sent = 0;
    for (const targetUser of users) {
      try {
        await ctx.api.sendMessage(targetUser.telegramId, text);
        sent++;
      } catch (error) {
        console.error(`Failed to send to ${targetUser.telegramId}:`, error);
      }
    }

    await ctx.reply(`✅ Рассылка завершена. Отправлено: ${sent}/${users.length}`);
  }
}

export async function adminPayments(conversation: Conversation<Context>, ctx: Context) {
  if (!ctx.from?.id) return;
  
  const user = await db.getUser(ctx.from.id);
  if (!user?.isAdmin) {
    await ctx.reply('❌ Недостаточно прав.');
    return;
  }

  await ctx.reply('💰 Просмотр платежей - функция в разработке.');
}
