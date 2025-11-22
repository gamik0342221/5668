# 🔒 Безопасность

## Важные аспекты безопасности

### 🔑 Защита токенов и credentials

#### Токен бота
- ❌ **Никогда** не публикуйте токен бота в открытых репозиториях
- ✅ Всегда используйте переменные окружения (`.env`)
- ✅ Добавьте `.env` в `.gitignore`
- ✅ Используйте разные токены для dev/prod

#### Session strings
- ✅ Хранятся в базе данных (in-memory по умолчанию)
- ✅ Не передаются клиенту
- ✅ Не логируются в консоль
- ⚠️ Для production используйте шифрование

### 🗄️ База данных

#### Текущая реализация (Development)
```typescript
// In-memory хранилище - НЕ для production!
private users: Map<number, User> = new Map();
```

⚠️ **Проблемы:**
- Данные теряются при перезапуске
- Нет персистентности
- Нет шифрования

#### Рекомендации для Production

**PostgreSQL с шифрованием:**
```typescript
import { Pool } from 'pg';
import crypto from 'crypto';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});

// Шифрование session strings
function encrypt(text: string): string {
  const cipher = crypto.createCipheriv(
    'aes-256-cbc',
    Buffer.from(process.env.ENCRYPTION_KEY!, 'hex'),
    Buffer.from(process.env.ENCRYPTION_IV!, 'hex')
  );
  return cipher.update(text, 'utf8', 'hex') + cipher.final('hex');
}

function decrypt(encrypted: string): string {
  const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    Buffer.from(process.env.ENCRYPTION_KEY!, 'hex'),
    Buffer.from(process.env.ENCRYPTION_IV!, 'hex')
  );
  return decipher.update(encrypted, 'hex', 'utf8') + decipher.final('utf8');
}
```

**Добавьте в .env:**
```env
DATABASE_URL=postgresql://user:pass@host:5432/dbname
ENCRYPTION_KEY=64_character_hex_key_here
ENCRYPTION_IV=32_character_hex_iv_here
```

### 👤 Управление пользователями

#### Права администратора

**Текущая реализация:**
```typescript
// Первый админ через .env
ADMIN_TELEGRAM_ID=123456789

// Дополнительные админы вручную
await db.updateUser(telegramId, { isAdmin: true });
```

**Рекомендации:**
1. Используйте отдельную таблицу для админов
2. Логируйте все админские действия
3. Используйте multi-factor authentication
4. Ограничьте время сессии админа

### 💳 Платежи и подписки

#### Текущая реализация
- ⚠️ Ручное подтверждение платежей
- ⚠️ Ссылки на СБП генерируются как примеры

#### Рекомендации для Production

**Интеграция с реальной платежной системой:**

```typescript
// Пример с ЮKassa (CloudPayments, etc.)
import { YooKassa } from '@a2seven/yoo-kassa';

const yookassa = new YooKassa({
  shopId: process.env.YOOKASSA_SHOP_ID!,
  secretKey: process.env.YOOKASSA_SECRET_KEY!
});

async function createPayment(amount: number, userId: number) {
  const payment = await yookassa.createPayment({
    amount: {
      value: amount.toFixed(2),
      currency: 'RUB'
    },
    confirmation: {
      type: 'redirect',
      return_url: `${process.env.APP_URL}/payment/success`
    },
    metadata: {
      userId: userId
    }
  });
  
  return payment.confirmation.confirmation_url;
}

// Webhook для автоматического подтверждения
async function handlePaymentWebhook(notification: any) {
  if (notification.event === 'payment.succeeded') {
    const userId = notification.object.metadata.userId;
    await activateSubscription(userId);
  }
}
```

### 🚫 Rate Limiting

**Защита от злоупотреблений:**

```typescript
import { RateLimiterMemory } from 'rate-limiter-flexible';

const rateLimiter = new RateLimiterMemory({
  points: 10, // количество запросов
  duration: 60, // в секундах
});

bot.use(async (ctx, next) => {
  if (!ctx.from) return;
  
  try {
    await rateLimiter.consume(ctx.from.id);
    await next();
  } catch {
    await ctx.reply('⏰ Слишком много запросов. Подождите минуту.');
  }
});
```

### 🔐 Telegram API безопасность

#### Best Practices для работы с аккаунтами

1. **Задержки между сообщениями**
   ```typescript
   const DELAY_BETWEEN_MESSAGES = 2000; // 2 секунды минимум
   await new Promise(resolve => setTimeout(resolve, DELAY_BETWEEN_MESSAGES));
   ```

2. **Лимиты Telegram**
   - Максимум 30 сообщений в секунду на аккаунт
   - Максимум 20 запросов в минуту для некоторых методов
   - Флуд ошибки приводят к временной блокировке

3. **Обработка ошибок**
   ```typescript
   try {
     await client.sendMessage(chatId, { message });
   } catch (error) {
     if (error.errorMessage === 'FLOOD_WAIT_X') {
       // Подождите X секунд
       await sleep(error.seconds * 1000);
     } else if (error.errorMessage === 'USER_BANNED_IN_CHANNEL') {
       // Пользователь заблокирован
       await markAccountAsInactive(accountId);
     }
   }
   ```

### 📝 Логирование

**Что логировать:**
- ✅ Ошибки и исключения
- ✅ Действия администратора
- ✅ Платежи и изменения подписок
- ✅ Добавление/удаление аккаунтов
- ✅ Запуск рассылок

**Что НЕ логировать:**
- ❌ Токены и пароли
- ❌ Session strings
- ❌ API credentials
- ❌ Персональные данные пользователей

**Пример безопасного логирования:**
```typescript
logger.info('User action', {
  userId: user.telegramId,
  action: 'create_broadcast',
  timestamp: new Date(),
  // НЕ логируем: sessionString, apiHash, etc.
});
```

### 🌐 HTTPS и SSL

**Для production обязательно:**
- ✅ Используйте HTTPS для webhook
- ✅ Используйте SSL сертификаты
- ✅ Проверяйте подлинность webhook запросов

```typescript
// Проверка Telegram webhook
function verifyTelegramWebhook(req: Request): boolean {
  const token = process.env.TELEGRAM_BOT_TOKEN!;
  const secretPath = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');
  
  return req.url.includes(secretPath);
}
```

### 🔍 Аудит безопасности

**Регулярно проверяйте:**

1. **Зависимости**
   ```bash
   npm audit
   npm audit fix
   ```

2. **Типы TypeScript**
   ```bash
   npm run build
   tsc --noEmit
   ```

3. **Логи на подозрительную активность**
   - Множественные неудачные попытки входа
   - Необычные паттерны рассылок
   - Аномальное количество запросов

4. **Backup базы данных**
   ```bash
   # PostgreSQL
   pg_dump dbname > backup_$(date +%Y%m%d).sql
   
   # Автоматический backup каждый день
   0 2 * * * /usr/bin/pg_dump dbname > /backups/db_$(date +\%Y\%m\%d).sql
   ```

### ⚠️ Дисклеймер

**Юридическая ответственность:**

1. Этот бот предоставляется "как есть"
2. Вы несете полную ответственность за его использование
3. Соблюдайте правила Telegram
4. Соблюдайте местное законодательство
5. Не используйте для спама или мошенничества

**Рекомендуемые документы:**
- Terms of Service
- Privacy Policy
- GDPR Compliance (для EU)
- Правила использования

### 📞 Сообщить о проблеме безопасности

Если вы нашли уязвимость:

1. **НЕ** публикуйте её в Issues
2. Отправьте email на: security@yourbot.com
3. Опишите проблему детально
4. Дождитесь ответа перед публикацией

---

## Чеклист перед production

- [ ] Замените in-memory БД на PostgreSQL/MongoDB
- [ ] Добавьте шифрование для session strings
- [ ] Настройте реальную платежную систему
- [ ] Добавьте rate limiting
- [ ] Настройте HTTPS для webhook
- [ ] Создайте систему логирования
- [ ] Настройте автоматические backup
- [ ] Добавьте мониторинг и алерты
- [ ] Создайте Terms of Service
- [ ] Создайте Privacy Policy
- [ ] Проведите security audit
- [ ] Настройте CI/CD с проверками безопасности

---

**Безопасность - это процесс, а не состояние. Регулярно обновляйте и проверяйте вашу систему! 🔒**
