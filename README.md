# 🤖 Telegram Broadcast Bot

Мощный Telegram бот для массовой рассылки сообщений через пользовательские аккаунты с системой подписок и веб-интерфейсом для управления.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Node](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen.svg)
![Astro](https://img.shields.io/badge/astro-5.13.5-orange.svg)
![Grammy](https://img.shields.io/badge/grammy-1.38.4-blue.svg)

---

## ✨ Возможности

### 🤖 Telegram Bot
- **Управление аккаунтами** - добавляйте и управляйте несколькими Telegram аккаунтами
- **Массовая рассылка** - отправляйте сообщения в группы и каналы
- **Умные задержки** - автоматические паузы между отправками для безопасности
- **Система подписок** - 3 тарифа с разными лимитами
- **Админ-панель** - полный контроль над пользователями и рассылками
- **Статистика** - отслеживание отправленных сообщений

### 🌐 Web Interface
- **Красивый дизайн** - современный интерфейс с Tailwind CSS
- **Управление ботом** - настройка webhook через браузер
- **Инструкции** - пошаговые гайды для пользователей
- **Адаптивность** - работает на всех устройствах

### 💰 Тарифные планы
- **Базовый** (1000₽/мес): 3 аккаунта, 100 сообщений/день
- **Премиум** (3000₽/мес): 10 аккаунтов, 500 сообщений/день
- **Безлимит** (7000₽/мес): неограниченно

---

## 🚀 Быстрый старт

### 1. Загрузка на GitHub

```bash
# Склонируйте или создайте новый репозиторий
git clone https://github.com/ваш-username/telegram-broadcast-bot.git
cd telegram-broadcast-bot

# Или используйте автоматический скрипт
./upload-to-github.sh
```

### 2. Деплой на Railway

1. Перейдите на [Railway](https://railway.app)
2. **New Project** → **Deploy from GitHub repo**
3. Выберите ваш репозиторий
4. Добавьте переменные окружения:
   ```env
   TELEGRAM_BOT_TOKEN=ваш_токен_от_BotFather
   ADMIN_TELEGRAM_ID=ваш_telegram_id
   ```
5. Railway автоматически соберет и запустит проект

### 3. Настройка

1. Откройте ваш Railway URL
2. Настройте webhook через веб-интерфейс
3. Откройте бота в Telegram
4. Отправьте `/start`

**Готово! Бот работает! 🎉**

---

## 📋 Требования

- **Node.js** >= 18.0.0
- **Telegram Bot Token** (получить у [@BotFather](https://t.me/BotFather))
- **Telegram ID** (узнать у [@userinfobot](https://t.me/userinfobot))
- **GitHub** аккаунт (для деплоя)
- **Railway** аккаунт (для хостинга)

---

## 📚 Документация

- **[GITHUB_UPLOAD_GUIDE.md](./GITHUB_UPLOAD_GUIDE.md)** - Загрузка на GitHub
- **[RAILWAY_DEPLOY.md](./RAILWAY_DEPLOY.md)** - Деплой на Railway
- **[DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)** - Чеклист для деплоя
- **[QUICKSTART.md](./QUICKSTART.md)** - Быстрый старт
- **[SETUP.md](./SETUP.md)** - Детальная настройка
- **[EXAMPLES.md](./EXAMPLES.md)** - Примеры использования
- **[FAQ.md](./FAQ.md)** - Частые вопросы
- **[SECURITY.md](./SECURITY.md)** - Безопасность

---

## 🏗️ Архитектура

```
telegram-broadcast-bot/
├── src/
│   ├── components/          # React компоненты
│   │   ├── BotManager.tsx   # Управление ботом
│   │   ├── Instructions.tsx # Инструкции
│   │   └── ui/             # UI компоненты (shadcn)
│   ├── lib/                # Основная логика
│   │   ├── bot.ts          # Логика бота
│   │   ├── bot-context.ts  # Контекст бота
│   │   ├── bot-conversations.ts # Диалоги
│   │   ├── bot-menus.ts    # Меню
│   │   ├── db.ts           # База данных
│   │   ├── telegram-client.ts # Telegram клиент
│   │   └── types.ts        # Типы
│   ├── pages/              # Astro страницы
│   │   ├── api/            # API роуты
│   │   │   └── bot/
│   │   │       ├── setup.ts    # Настройка webhook
│   │   │       └── webhook.ts  # Обработка сообщений
│   │   └── index.astro     # Главная страница
│   ├── layouts/            # Layouts
│   │   └── main.astro
│   └── styles/             # Стили
│       └── global.css
├── generated/              # Webflow стили
├── railway.json           # Конфиг Railway
├── astro.config.mjs       # Конфиг Astro
├── package.json           # Зависимости
└── tsconfig.json          # TypeScript
```

---

## 🛠️ Технологии

- **[Astro](https://astro.build)** - Веб-фреймворк
- **[Grammy](https://grammy.dev)** - Telegram Bot фреймворк
- **[React](https://react.dev)** - UI компоненты
- **[Tailwind CSS](https://tailwindcss.com)** - Стили
- **[shadcn/ui](https://ui.shadcn.com)** - UI компоненты
- **[Railway](https://railway.app)** - Хостинг
- **[TypeScript](https://www.typescriptlang.org)** - Типизация

---

## 🔧 Локальная разработка

### Установка

```bash
# Клонируйте репозиторий
git clone https://github.com/ваш-username/telegram-broadcast-bot.git
cd telegram-broadcast-bot

# Установите зависимости
npm install
```

### Настройка переменных окружения

```bash
# Скопируйте пример
cp env.example .env

# Отредактируйте .env
nano .env
```

Заполните:
```env
TELEGRAM_BOT_TOKEN=ваш_токен
ADMIN_TELEGRAM_ID=ваш_id
```

### Запуск

```bash
# Режим разработки
npm run dev

# Сборка
npm run build

# Превью продакшн версии
npm run preview

# Запуск продакшн сервера
npm run start
```

### Тестирование webhook локально

Используйте [ngrok](https://ngrok.com) для тестирования webhook:

```bash
# В одном терминале
npm run dev

# В другом терминале
ngrok http 3000

# Используйте ngrok URL для настройки webhook
```

---

## 📊 Функционал бота

### Для пользователей

- `/start` - Начало работы
- `👤 Профиль` - Просмотр информации о подписке
- `📱 Мои аккаунты` - Управление Telegram аккаунтами
  - Добавить аккаунт
  - Удалить аккаунт
  - Список аккаунтов
- `📨 Создать рассылку` - Массовая отправка сообщений
- `💳 Купить подписку` - Выбор тарифа
- `📊 Статистика` - Просмотр статистики

### Для администраторов

- `⚙️ Админ` - Админ-панель
  - Список пользователей
  - Управление подписками
  - Статистика системы
  - Логи рассылок

---

## 🔐 Безопасность

### Хранение данных

- Сессии Telegram шифруются
- Токены не хранятся в открытом виде
- Данные изолированы по пользователям

### Защита от флуда

- Автоматические задержки между сообщениями
- Лимиты на количество сообщений
- Проверка на спам

### Переменные окружения

**НИКОГДА** не коммитьте `.env` файл!

```bash
# Всегда в .gitignore
.env
.env.local
.env.production
```

Подробнее: [SECURITY.md](./SECURITY.md)

---

## 📈 Масштабирование

### База данных

По умолчанию используется in-memory хранилище. Для продакшна рекомендуется PostgreSQL:

```bash
# В Railway добавьте PostgreSQL
# Railway автоматически установит DATABASE_URL

# Обновите src/lib/db.ts для использования PostgreSQL
```

### Несколько инстансов

Railway поддерживает горизонтальное масштабирование:

```json
// railway.json
{
  "deploy": {
    "numReplicas": 3
  }
}
```

---

## 🐛 Troubleshooting

### Бот не отвечает

1. Проверьте переменные окружения в Railway
2. Проверьте webhook: `/api/bot/setup`
3. Смотрите логи в Railway Dashboard

### Ошибки при сборке

```bash
# Локально проверьте сборку
npm run build

# Проверьте версии Node.js
node --version  # должно быть >= 18
```

### Webhook не настраивается

```bash
# Удалите старый webhook
curl -X POST "https://api.telegram.org/bot<TOKEN>/deleteWebhook"

# Установите новый
curl -X GET "https://ваш-url.railway.app/api/bot/setup"
```

---

## 🤝 Вклад в проект

Мы приветствуем вклад в проект!

1. Fork репозитория
2. Создайте ветку для фичи (`git checkout -b feature/amazing-feature`)
3. Закоммитьте изменения (`git commit -m 'Add amazing feature'`)
4. Запушьте в ветку (`git push origin feature/amazing-feature`)
5. Откройте Pull Request

---

## 📄 Лицензия

Этот проект лицензирован под MIT License - смотрите [LICENSE](./LICENSE) для деталей.

---

## 👨‍💻 Автор

Создано для массовых рассылок в Telegram с любовью ❤️

---

## 🔗 Полезные ссылки

- **Telegram Bot API**: https://core.telegram.org/bots/api
- **Grammy Documentation**: https://grammy.dev
- **Astro Documentation**: https://docs.astro.build
- **Railway Documentation**: https://docs.railway.app
- **shadcn/ui**: https://ui.shadcn.com

---

## 📞 Поддержка

- 📧 Email: support@example.com
- 💬 Telegram: [@your_support_bot](https://t.me/your_support_bot)
- 🐛 Issues: [GitHub Issues](https://github.com/ваш-username/telegram-broadcast-bot/issues)

---

## 🎯 Roadmap

- [ ] Поддержка медиа файлов в рассылках
- [ ] Отложенная отправка (scheduling)
- [ ] A/B тестирование сообщений
- [ ] Интеграция с платежными системами
- [ ] Аналитика и отчеты
- [ ] API для интеграции
- [ ] Многоязычность
- [ ] Docker контейнеризация

---

<div align="center">

**⭐ Поставьте звезду если проект был полезен! ⭐**

Made with ❤️ for Telegram community

</div>
