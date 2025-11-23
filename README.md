# 🤖 Telegram Бот Рассылки

> Профессиональная платформа для массовой рассылки сообщений в Telegram через пользовательские аккаунты с системой подписок и админ-панелью.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![Railway Deploy](https://img.shields.io/badge/Deploy-Railway-purple)](https://railway.app)

---

## ✨ Возможности

- 🔐 **Многопользовательская система** с регистрацией через Telegram
- 👥 **Управление несколькими аккаунтами** - добавляйте свои Telegram аккаунты для рассылки
- 📨 **Массовая рассылка** в группы и каналы с умными задержками
- 💳 **Система подписок** с тремя тарифными планами (Базовый, Премиум, Безлимит)
- 💰 **Прием платежей через СБП** с автоматической генерацией ссылок
- ⚙️ **Админ-панель** для управления пользователями, платежами и настройками
- 📊 **Статистика** - отслеживание отправленных сообщений и активности
- 🔒 **Безопасность** - session strings хранятся в зашифрованном виде
- 🎨 **Современный UI** - адаптивный веб-интерфейс на React + Astro
- 🚀 **Легкий деплой** на Railway с автоматической настройкой

---

## 🎯 Кому подойдет?

- **Маркетологам** - для продвижения товаров/услуг
- **Предпринимателям** - для связи с клиентами
- **Комьюнити-менеджерам** - для управления группами
- **SMM-специалистам** - для автоматизации рассылок

---

## 🚀 Быстрый старт

### За 5 минут:

1. **Получите токен бота** от [@BotFather](https://t.me/BotFather)
2. **Клонируйте проект**:
   ```bash
   git clone https://github.com/ваш-username/telegram-broadcast-bot.git
   cd telegram-broadcast-bot
   npm install
   ```
3. **Настройте `.env`**:
   ```env
   TELEGRAM_BOT_TOKEN=ваш_токен
   ADMIN_TOKEN=ваш_секретный_пароль
   APP_URL=http://localhost:3000
   ```
4. **Запустите**:
   ```bash
   npm run dev
   ```

📖 **Полная инструкция**: [ИНСТРУКЦИЯ_ПО_ЗАПУСКУ.md](./ИНСТРУКЦИЯ_ПО_ЗАПУСКУ.md)

---

## 📋 Технологии

- **Backend**: Node.js, Astro
- **Frontend**: React, TypeScript, TailwindCSS
- **UI**: shadcn/ui компоненты
- **Bot Framework**: Grammy
- **Telegram API**: telegram (MTProto)
- **Database**: JSON-based (легко переключить на PostgreSQL/MongoDB)
- **Deploy**: Railway (или любая Node.js платформа)

---

## 🏗️ Структура проекта

```
telegram-broadcast-bot/
├── src/
│   ├── components/          # React компоненты
│   │   ├── AdminPanel.tsx   # Админ-панель
│   │   ├── BotManager.tsx   # Управление ботом
│   │   ├── Instructions.tsx # Документация
│   │   └── ui/              # UI компоненты (shadcn)
│   ├── lib/                 # Бизнес-логика
│   │   ├── bot.ts           # Основной код бота
│   │   ├── db.ts            # Работа с БД
│   │   ├── telegram-client.ts # Telegram MTProto
│   │   └── types.ts         # TypeScript типы
│   ├── pages/               # Страницы Astro
│   │   ├── index.astro      # Главная страница
│   │   ├── admin.astro      # Страница админки
│   │   └── api/             # API endpoints
│   └── styles/              # Глобальные стили
├── .env.example             # Пример переменных окружения
├── package.json             # Зависимости
└── README.md                # Документация
```

---

## 💰 Тарифные планы

| План | Цена | Аккаунты | Сообщения/день |
|------|------|----------|----------------|
| 🟢 **Базовый** | 1000₽/мес | До 3 | 100 |
| 🟡 **Премиум** | 3000₽/мес | До 10 | 500 |
| 🔴 **Безлимит** | 7000₽/мес | Без ограничений | Без ограничений |

*Цены можно настроить в админ-панели*

---

## 🔧 Настройка и запуск

### Локальная разработка

```bash
# 1. Установка зависимостей
npm install

# 2. Настройка переменных окружения
cp env.example .env
# Отредактируйте .env

# 3. Запуск в режиме разработки
npm run dev

# 4. Сборка для продакшена
npm run build

# 5. Запуск продакшен версии
npm run preview
```

### Деплой на Railway

```bash
# 1. Установите Railway CLI
npm i -g @railway/cli

# 2. Войдите в Railway
railway login

# 3. Создайте проект
railway init

# 4. Добавьте переменные окружения
railway variables set TELEGRAM_BOT_TOKEN=ваш_токен
railway variables set ADMIN_TOKEN=ваш_пароль
railway variables set SBP_PHONE=+79001234567

# 5. Деплой
railway up
```

Или через GitHub:
1. Подключите репозиторий к Railway
2. Railway автоматически задеплоит проект
3. Настройте переменные окружения в веб-интерфейсе

---

## 📚 Документация

### Основные команды бота:

- `/start` - Начало работы с ботом
- `/help` - Помощь и инструкции
- `/account` - Управление Telegram аккаунтами
  - ➕ Добавить аккаунт
  - 📋 Список аккаунтов
  - 🗑️ Удалить аккаунт
- `/broadcast` - Создание рассылки
- `/subscription` - Управление подпиской
- `/stats` - Статистика использования
- `/admin` - Админ-панель (только для админов)

### API Endpoints:

```
GET  /api/bot/setup              # Настройка webhook
POST /api/bot/webhook            # Telegram webhook

POST /api/admin/auth             # Авторизация админа
GET  /api/admin/stats            # Статистика
GET  /api/admin/users            # Список пользователей
GET  /api/admin/payments         # Список платежей
POST /api/admin/payments/:id/confirm  # Подтвердить платеж
POST /api/admin/payments/:id/reject   # Отклонить платеж
GET  /api/admin/plans            # Тарифные планы
PATCH /api/admin/plans/:key      # Обновить тариф
```

---

## 🔐 Безопасность

### Переменные окружения:

```env
# Обязательные
TELEGRAM_BOT_TOKEN=ваш_токен_от_botfather    # Токен бота
ADMIN_TOKEN=секретный_пароль_админа          # Токен для админки
APP_URL=https://ваш-домен.up.railway.app     # URL приложения

# Опциональные
SBP_PHONE=+79001234567                       # Телефон для СБП
PORT=3000                                     # Порт (Railway установит автоматически)
DATABASE_PATH=./data/db.json                  # Путь к БД
```

### Рекомендации:

- ✅ Используйте сложные пароли для `ADMIN_TOKEN`
- ✅ Не публикуйте `.env` в Git (уже в .gitignore)
- ✅ Регулярно обновляйте зависимости: `npm update`
- ✅ Мониторьте логи на предмет подозрительной активности
- ✅ Используйте HTTPS для webhook (Railway предоставляет автоматически)

---

## 🆘 Решение проблем

### Бот не отвечает?

1. Проверьте webhook:
   ```bash
   curl "https://api.telegram.org/bot<токен>/getWebhookInfo"
   ```
2. Проверьте логи Railway: `railway logs`
3. Убедитесь, что `APP_URL` правильный

### Ошибка "Invalid token"?

1. Проверьте `TELEGRAM_BOT_TOKEN` в .env
2. Получите новый токен: `/token` у @BotFather
3. Перезапустите приложение

### База данных не сохраняется?

Railway использует эфемерную файловую систему. Для постоянного хранения:
- Используйте Railway Volumes
- Или переключитесь на PostgreSQL/MongoDB

### Подробнее:
См. [ИНСТРУКЦИЯ_ПО_ЗАПУСКУ.md](./ИНСТРУКЦИЯ_ПО_ЗАПУСКУ.md) раздел "Решение проблем"

---

## 🛠️ Разработка

### Добавление новых функций:

1. **Новая команда бота**: редактируйте `src/lib/bot.ts`
2. **Новый API endpoint**: добавьте в `src/pages/api/`
3. **Новый компонент UI**: добавьте в `src/components/`
4. **Новый тип**: добавьте в `src/lib/types.ts`

### Структура базы данных:

```typescript
{
  users: {
    [telegramId]: {
      telegramId: number,
      username?: string,
      firstName?: string,
      lastName?: string,
      subscription: {
        active: boolean,
        plan?: string,
        expiresAt?: string
      },
      accounts: TelegramAccount[],
      messagesCount: number,
      isAdmin: boolean,
      createdAt: string
    }
  },
  payments: Payment[],
  broadcasts: Broadcast[]
}
```

---

## 🤝 Вклад в проект

Приветствуются любые улучшения! 

1. Fork проекта
2. Создайте ветку: `git checkout -b feature/amazing-feature`
3. Commit изменений: `git commit -m 'Add amazing feature'`
4. Push в ветку: `git push origin feature/amazing-feature`
5. Откройте Pull Request

---

## 📄 Лицензия

Этот проект распространяется под лицензией MIT. См. файл [LICENSE](LICENSE) для подробностей.

---

## 👨‍💻 Автор

**Ваше Имя**

- GitHub: [@ваш-username](https://github.com/ваш-username)
- Telegram: [@ваш_username](https://t.me/ваш_username)
- Email: your.email@example.com

---

## 🌟 Поддержка проекта

Если проект был полезен:

- ⭐ Поставьте звезду на GitHub
- 🔄 Сделайте fork и улучшите
- 📢 Расскажите друзьям
- 🐛 Сообщите об ошибках в Issues

---

## 📝 Changelog

### v1.0.0 (2024)
- ✨ Первый релиз
- 🤖 Базовый функционал бота
- 👥 Система управления аккаунтами
- 📨 Функция массовой рассылки
- 💳 Система подписок
- ⚙️ Админ-панель
- 📊 Статистика

---

## 🔗 Полезные ссылки

- [Telegram Bot API](https://core.telegram.org/bots/api)
- [Grammy Framework](https://grammy.dev)
- [Astro документация](https://docs.astro.build)
- [Railway документация](https://docs.railway.app)
- [shadcn/ui](https://ui.shadcn.com)

---

## ⚠️ Дисклеймер

Этот бот предназначен для легальной рассылки сообщений в группы и каналы, где у вас есть разрешение. 

**Не используйте для:**
- ❌ Спама
- ❌ Нарушения правил Telegram
- ❌ Рассылки без согласия получателей
- ❌ Незаконной деятельности

Автор не несет ответственности за неправомерное использование.

---

<p align="center">
  Сделано с ❤️ для автоматизации Telegram рассылок
</p>

<p align="center">
  <a href="#-telegram-бот-рассылки">⬆ Вернуться к началу</a>
</p>
