# 📚 Примеры использования

## Содержание
- [Основные сценарии](#основные-сценарии)
- [API примеры](#api-примеры)
- [Расширение функционала](#расширение-функционала)

## 🎯 Основные сценарии

### Сценарий 1: Новый пользователь регистрируется

```
Пользователь → /start

Бот:
👋 Добро пожаловать, Иван!
🤖 Я бот для массовой рассылки...
[Главное меню]

Пользователь → 💳 Подписка

Бот:
💳 Ваша подписка
❌ Подписка не активна
[Тарифы: Базовый, Премиум, Безлимит]

Пользователь → Выбирает "Базовый"

Бот:
💳 Оплата подписки "Базовый"
Сумма: 1000₽
🔗 Ссылка для оплаты: [СБП ссылка]
ID платежа: pay_1234...

Пользователь → Оплачивает и отправляет скриншот

Админ → /admin → Подтвердить оплату → pay_1234...

Бот пользователю:
✅ Ваша подписка активирована!
```

### Сценарий 2: Добавление первого аккаунта

```
Пользователь → ➕ Добавить аккаунт

Бот:
📱 Добавление аккаунта
Введите API ID:

Пользователь → 12345678

Бот:
Введите API Hash:

Пользователь → abcdef1234567890abcdef1234567890

Бот:
Введите номер телефона:

Пользователь → +79991234567

Бот:
Код подтверждения будет отправлен...
Введите код:

Пользователь → 12345

Бот:
⏳ Подключаемся к аккаунту...
✅ Аккаунт успешно добавлен!
```

### Сценарий 3: Создание рассылки

```
Пользователь → 📨 Создать рассылку

Бот:
📨 Создание рассылки
Введите текст сообщения:

Пользователь:
Привет! Это тестовое сообщение 👋

Бот:
Введите ID или username целевых групп/каналов:

Пользователь:
@testchannel1, @testgroup2, -1001234567890

Бот:
✅ Рассылка создана!
📊 Аккаунтов: 2
📍 Целей: 3
Начать рассылку? (да/нет)

Пользователь → да

Бот:
⏳ Рассылка началась...
[через некоторое время]
✅ Рассылка завершена!
📤 Отправлено: 5
❌ Ошибок: 1
```

## 💻 API примеры

### Работа с базой данных

```typescript
import { db } from './src/lib/db';

// Создание пользователя
const user = await db.createUser({
  telegramId: 123456789,
  username: 'john_doe',
  firstName: 'John',
  lastName: 'Doe',
  subscription: {
    active: false,
  },
  isAdmin: false,
});

// Обновление подписки
await db.updateUser(123456789, {
  subscription: {
    active: true,
    expiresAt: new Date('2024-12-31'),
    plan: 'premium',
  },
});

// Добавление аккаунта
const account = await db.createAccount({
  id: 'acc_' + Date.now(),
  userId: 123456789,
  phoneNumber: '+79991234567',
  sessionString: 'encrypted_session_string',
  apiId: '12345678',
  apiHash: 'abcdef...',
  isActive: true,
});

// Создание рассылки
const broadcast = await db.createBroadcast({
  id: 'broadcast_' + Date.now(),
  userId: 123456789,
  text: 'Привет всем!',
  targetGroups: ['@channel1', '@group2'],
  accountIds: ['acc_123', 'acc_456'],
  status: 'pending',
  sentCount: 0,
  failedCount: 0,
});

// Получение статистики
const userAccounts = await db.getUserAccounts(123456789);
const userBroadcasts = await db.getUserBroadcasts(123456789);
const activeSub = await db.getUserActiveSubscription(123456789);

console.log(`Аккаунтов: ${userAccounts.length}`);
console.log(`Рассылок: ${userBroadcasts.length}`);
console.log(`Подписка: ${activeSub?.plan || 'нет'}`);
```

### Работа с Telegram клиентом

```typescript
import { telegramClientManager, createTelegramSession } from './src/lib/telegram-client';
import { db } from './src/lib/db';

// Создание новой сессии
async function addNewAccount(
  userId: number,
  apiId: string,
  apiHash: string,
  phoneNumber: string,
  phoneCode: string
) {
  try {
    const sessionString = await createTelegramSession(
      apiId,
      apiHash,
      phoneNumber,
      phoneCode
    );

    const account = await db.createAccount({
      id: `acc_${Date.now()}`,
      userId,
      phoneNumber,
      sessionString,
      apiId,
      apiHash,
      isActive: true,
    });

    return { success: true, account };
  } catch (error) {
    return { success: false, error };
  }
}

// Отправка рассылки
async function sendBroadcast(
  broadcastId: string,
  accountIds: string[],
  targetChats: string[],
  message: string
) {
  const accounts = await Promise.all(
    accountIds.map(id => db.getAccount(id))
  );

  const activeAccounts = accounts.filter(
    acc => acc && acc.isActive
  ) as TelegramAccount[];

  const result = await telegramClientManager.sendBroadcast(
    activeAccounts,
    targetChats,
    message,
    (sent, failed) => {
      console.log(`Progress: sent=${sent}, failed=${failed}`);
    }
  );

  await db.updateBroadcast(broadcastId, {
    status: 'completed',
    sentCount: result.sent,
    failedCount: result.failed,
    completedAt: new Date(),
  });

  return result;
}
```

### Расширенные примеры диалогов

```typescript
import type { Conversation } from '@grammyjs/conversations';
import type { Context } from './src/lib/bot-context';

// Диалог с проверкой подписки
export async function premiumFeature(
  conversation: Conversation<Context>,
  ctx: Context
) {
  const user = ctx.session.user;
  const activeSub = await db.getUserActiveSubscription(user!.telegramId);

  if (!activeSub || activeSub.plan === 'basic') {
    await ctx.reply(
      '⭐️ Эта функция доступна только на тарифе Премиум или Безлимит.\n\n' +
      'Обновить подписку?',
      {
        reply_markup: {
          inline_keyboard: [[
            { text: '✅ Да, обновить', callback_data: 'upgrade_subscription' },
            { text: '❌ Нет, спасибо', callback_data: 'cancel' }
          ]]
        }
      }
    );
    return;
  }

  // Продолжаем с premium функционалом
  await ctx.reply('🎉 У вас есть доступ к этой функции!');
}

// Диалог с множественным выбором
export async function selectAccounts(
  conversation: Conversation<Context>,
  ctx: Context
) {
  const userId = ctx.from?.id;
  if (!userId) return [];

  const accounts = await db.getUserAccounts(userId);

  if (accounts.length === 0) {
    await ctx.reply('У вас нет добавленных аккаунтов.');
    return [];
  }

  let text = 'Выберите аккаунты (через запятую):\n\n';
  accounts.forEach((acc, idx) => {
    const status = acc.isActive ? '✅' : '❌';
    text += `${idx + 1}. ${status} ${acc.phoneNumber}\n`;
  });
  text += '\nНапример: 1,2,3 или "все"';

  await ctx.reply(text);

  const response = await conversation.wait();
  const input = response.message?.text;

  if (!input) return [];

  if (input.toLowerCase() === 'все' || input.toLowerCase() === 'all') {
    return accounts.filter(acc => acc.isActive);
  }

  const indices = input.split(',').map(s => parseInt(s.trim()) - 1);
  const selected = indices
    .filter(i => i >= 0 && i < accounts.length)
    .map(i => accounts[i])
    .filter(acc => acc.isActive);

  await ctx.reply(`Выбрано аккаунтов: ${selected.length}`);
  return selected;
}

// Диалог с подтверждением
export async function confirmAction(
  conversation: Conversation<Context>,
  ctx: Context,
  message: string
): Promise<boolean> {
  await ctx.reply(message + '\n\nПодтвердите (да/нет):');

  const response = await conversation.wait();
  const answer = response.message?.text?.toLowerCase();

  return answer === 'да' || answer === 'yes' || answer === 'y';
}
```

## 🔧 Расширение функционала

### Добавление планировщика рассылок

```typescript
// src/lib/scheduler.ts
import cron from 'node-cron';
import { db } from './db';
import { telegramClientManager } from './telegram-client';

interface ScheduledBroadcast {
  id: string;
  userId: number;
  scheduledTime: Date;
  broadcastId: string;
}

const scheduledBroadcasts: Map<string, ScheduledBroadcast> = new Map();

export function scheduleBroadcast(
  broadcastId: string,
  userId: number,
  scheduledTime: Date
) {
  const id = `sched_${Date.now()}`;
  scheduledBroadcasts.set(id, {
    id,
    userId,
    scheduledTime,
    broadcastId,
  });

  // Планируем выполнение
  const cronTime = new Date(scheduledTime);
  cron.schedule(
    `${cronTime.getMinutes()} ${cronTime.getHours()} ${cronTime.getDate()} ${cronTime.getMonth() + 1} *`,
    async () => {
      await executeBroadcast(broadcastId);
      scheduledBroadcasts.delete(id);
    }
  );

  return id;
}

async function executeBroadcast(broadcastId: string) {
  const broadcast = await db.getBroadcast(broadcastId);
  if (!broadcast) return;

  const accounts = await Promise.all(
    broadcast.accountIds.map(id => db.getAccount(id))
  );

  const activeAccounts = accounts.filter(
    acc => acc && acc.isActive
  ) as TelegramAccount[];

  const result = await telegramClientManager.sendBroadcast(
    activeAccounts,
    broadcast.targetGroups,
    broadcast.text
  );

  await db.updateBroadcast(broadcastId, {
    status: 'completed',
    sentCount: result.sent,
    failedCount: result.failed,
    completedAt: new Date(),
  });
}
```

### Добавление аналитики

```typescript
// src/lib/analytics.ts
import { db } from './db';

export interface AnalyticsData {
  totalUsers: number;
  activeSubscriptions: number;
  totalBroadcasts: number;
  totalMessagesSent: number;
  revenue: number;
  averageMessagesPerUser: number;
}

export async function getAnalytics(): Promise<AnalyticsData> {
  const users = await db.getAllUsers();
  const activeUsers = users.filter(u => u.subscription.active);
  
  let totalBroadcasts = 0;
  let totalMessagesSent = 0;
  
  for (const user of users) {
    const broadcasts = await db.getUserBroadcasts(user.telegramId);
    totalBroadcasts += broadcasts.length;
    totalMessagesSent += broadcasts.reduce((sum, b) => sum + b.sentCount, 0);
  }

  // Подсчет дохода (упрощенно)
  const revenue = activeUsers.reduce((sum, user) => {
    const plan = user.subscription.plan || 'basic';
    const prices = { basic: 1000, premium: 3000, unlimited: 7000 };
    return sum + (prices[plan] || 0);
  }, 0);

  return {
    totalUsers: users.length,
    activeSubscriptions: activeUsers.length,
    totalBroadcasts,
    totalMessagesSent,
    revenue,
    averageMessagesPerUser: totalMessagesSent / users.length || 0,
  };
}

// Использование в админ-панели
export async function adminAnalytics(
  conversation: Conversation<Context>,
  ctx: Context
) {
  const analytics = await getAnalytics();

  await ctx.reply(
    '📊 <b>Аналитика</b>\n\n' +
    `👥 Пользователей: ${analytics.totalUsers}\n` +
    `✅ Активных подписок: ${analytics.activeSubscriptions}\n` +
    `📨 Рассылок создано: ${analytics.totalBroadcasts}\n` +
    `📤 Сообщений отправлено: ${analytics.totalMessagesSent}\n` +
    `💰 Доход: ${analytics.revenue}₽\n` +
    `📊 Среднее сообщений на пользователя: ${analytics.averageMessagesPerUser.toFixed(1)}`,
    { parse_mode: 'HTML' }
  );
}
```

### Добавление уведомлений

```typescript
// src/lib/notifications.ts
import type { Bot } from 'grammy';
import type { Context } from './bot-context';
import { db } from './db';

export class NotificationService {
  constructor(private bot: Bot<Context>) {}

  async notifyUser(userId: number, message: string) {
    try {
      await this.bot.api.sendMessage(userId, message, {
        parse_mode: 'HTML',
      });
    } catch (error) {
      console.error(`Failed to notify user ${userId}:`, error);
    }
  }

  async notifySubscriptionExpiring(userId: number, daysLeft: number) {
    await this.notifyUser(
      userId,
      `⏰ <b>Внимание!</b>\n\n` +
      `Ваша подписка истекает через ${daysLeft} ${daysLeft === 1 ? 'день' : 'дней'}.\n\n` +
      `Продлите подписку, чтобы продолжить пользоваться ботом.\n\n` +
      `Команда: /subscription`
    );
  }

  async notifyBroadcastCompleted(
    userId: number,
    broadcastId: string,
    sent: number,
    failed: number
  ) {
    await this.notifyUser(
      userId,
      `✅ <b>Рассылка завершена</b>\n\n` +
      `ID: <code>${broadcastId}</code>\n` +
      `📤 Отправлено: ${sent}\n` +
      `❌ Ошибок: ${failed}`
    );
  }

  async notifyPaymentConfirmed(userId: number, plan: string, expiresAt: Date) {
    await this.notifyUser(
      userId,
      `✅ <b>Платеж подтвержден!</b>\n\n` +
      `Тариф: ${plan}\n` +
      `Действует до: ${expiresAt.toLocaleDateString()}\n\n` +
      `Спасибо за использование нашего бота! 🎉`
    );
  }
}

// Использование
const notificationService = new NotificationService(bot);

// Проверка истекающих подписок (запускать через cron)
async function checkExpiringSubscriptions() {
  const users = await db.getAllUsers();
  const now = new Date();
  const threeDaysLater = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);

  for (const user of users) {
    if (user.subscription.active && user.subscription.expiresAt) {
      const expiresAt = new Date(user.subscription.expiresAt);
      
      if (expiresAt < threeDaysLater && expiresAt > now) {
        const daysLeft = Math.ceil(
          (expiresAt.getTime() - now.getTime()) / (24 * 60 * 60 * 1000)
        );
        await notificationService.notifySubscriptionExpiring(
          user.telegramId,
          daysLeft
        );
      }
    }
  }
}
```

## 🎨 Кастомизация UI

### Собственные кнопки и меню

```typescript
import { InlineKeyboard } from 'grammy';

// Создание inline кнопок
const keyboard = new InlineKeyboard()
  .text('✅ Подтвердить', 'confirm_action')
  .text('❌ Отменить', 'cancel_action')
  .row()
  .url('📖 Документация', 'https://docs.example.com');

await ctx.reply('Выберите действие:', {
  reply_markup: keyboard,
});

// Обработка callback
bot.callbackQuery('confirm_action', async (ctx) => {
  await ctx.answerCallbackQuery('Действие подтверждено!');
  await ctx.editMessageText('✅ Действие выполнено успешно!');
});
```

---

**Это только примеры! Адаптируйте их под свои нужды. 🚀**
