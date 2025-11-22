# 🚂 Деплой Telegram Broadcast Bot на Railway

## 📋 Быстрый старт

### 1️⃣ Подготовка репозитория

```bash
# Клонируйте ваш репозиторий
git clone https://github.com/ваш-username/ваш-репозиторий.git
cd ваш-репозиторий

# Создайте новую ветку для бота
git checkout -b telegram-broadcast-bot

# Скопируйте все файлы проекта в эту папку
# (кроме node_modules, dist, .env)
```

### 2️⃣ Коммит и пуш

```bash
# Убедитесь что все важные файлы на месте:
ls -la

# Должны быть:
# ✅ package.json
# ✅ railway.json
# ✅ astro.config.mjs
# ✅ tsconfig.json
# ✅ src/
# ✅ generated/
# ✅ env.example
# ❌ .env (НЕ должен быть!)

# Добавьте все файлы
git add .

# Коммит
git commit -m "feat: add telegram broadcast bot for Railway deployment"

# Пуш в новую ветку
git push origin telegram-broadcast-bot
```

### 3️⃣ Настройка Railway

#### A. Создайте новый проект или откройте существующий

1. Перейдите на [railway.app](https://railway.app)
2. Нажмите **"New Project"** или откройте существующий
3. Выберите **"Deploy from GitHub repo"**

#### B. Выберите репозиторий и ветку

1. **Repository**: Выберите ваш репозиторий
2. **Branch**: `telegram-broadcast-bot` ⭐ **ВАЖНО!**
3. **Root Directory**: `/` (если проект в корне)

#### C. Настройте переменные окружения

В разделе **Variables** добавьте:

```env
# ОБЯЗАТЕЛЬНЫЕ переменные:
TELEGRAM_BOT_TOKEN=1234567890:ABCdefGHIjklMNOpqrsTUVwxyz
ADMIN_TELEGRAM_ID=123456789

# ОПЦИОНАЛЬНЫЕ (Railway сам добавит PORT):
NODE_ENV=production
HOST=0.0.0.0
```

**Как получить токен бота:**
1. Откройте [@BotFather](https://t.me/BotFather) в Telegram
2. Отправьте `/newbot`
3. Следуйте инструкциям
4. Скопируйте токен

**Как получить ваш Telegram ID:**
1. Откройте [@userinfobot](https://t.me/userinfobot)
2. Отправьте `/start`
3. Скопируйте ваш ID

#### D. Настройки деплоя (автоматически через railway.json)

Railway автоматически использует настройки из `railway.json`:

```json
{
  "build": {
    "builder": "NIXPACKS",
    "buildCommand": "npm install && npm run build"
  },
  "deploy": {
    "startCommand": "npm run start",
    "restartPolicyType": "ON_FAILURE"
  }
}
```

### 4️⃣ Деплой!

Railway автоматически начнет деплой после:
- ✅ Выбора репозитория
- ✅ Настройки переменных окружения
- ✅ Первого коммита в ветку `telegram-broadcast-bot`

**Процесс деплоя:**
1. 📥 Railway клонирует репозиторий
2. 📦 Установит зависимости (`npm install`)
3. 🔨 Соберет проект (`npm run build`)
4. 🚀 Запустит сервер (`npm run start`)

### 5️⃣ Настройка Webhook

После успешного деплоя:

1. **Получите URL от Railway:**
   ```
   Railway Dashboard → Deployments → Domain
   Пример: https://ваш-проект.up.railway.app
   ```

2. **Настройте webhook через веб-интерфейс:**
   - Откройте: `https://ваш-проект.up.railway.app`
   - Вы увидите красивую страницу с формой
   - Введите токен бота
   - Нажмите **"Настроить Webhook"**
   - ✅ Готово!

3. **Или настройте вручную через API:**
   ```bash
   curl -X GET "https://ваш-проект.up.railway.app/api/bot/setup"
   ```

### 6️⃣ Тестирование

1. **Откройте вашего бота в Telegram**
2. **Отправьте команду** `/start`
3. **Вы должны увидеть приветственное сообщение!** 🎉

```
👋 Добро пожаловать в Telegram Broadcast Bot!

Выберите действие:
• 📱 Управление аккаунтами
• 📨 Создать рассылку
• 💳 Купить подписку
• 📊 Статистика
```

---

## 🔄 Автоматический деплой

После настройки, каждый push в ветку `telegram-broadcast-bot` автоматически запускает деплой!

```bash
# Внесите изменения
nano src/lib/bot.ts

# Закоммитьте
git add .
git commit -m "update: улучшил функционал рассылки"

# Запушьте
git push origin telegram-broadcast-bot

# Railway автоматически задеплоит! 🚀
```

---

## 📊 Мониторинг

### Просмотр логов:

**В Railway Dashboard:**
1. Откройте ваш проект
2. Перейдите в **Deployments**
3. Нажмите на последний деплой
4. Нажмите **"View Logs"**

**Через Railway CLI:**
```bash
# Установите Railway CLI
npm i -g @railway/cli

# Войдите
railway login

# Подключитесь к проекту
railway link

# Смотрите логи
railway logs
```

### Проверка статуса:

```bash
# Проверка здоровья сервера
curl https://ваш-проект.up.railway.app

# Проверка webhook
curl https://ваш-проект.up.railway.app/api/bot/setup

# Информация о боте
curl https://api.telegram.org/bot<ВАШ_ТОКЕН>/getWebhookInfo
```

---

## 🔧 Troubleshooting

### ❌ Проблема: Build failed

**Решение:**
```bash
# Проверьте логи в Railway Dashboard
# Типичные причины:
# 1. Отсутствует package.json
# 2. Синтаксические ошибки в коде
# 3. Несовместимые версии зависимостей

# Проверьте локально:
npm install
npm run build
```

### ❌ Проблема: Bot не отвечает

**Решение:**
```bash
# 1. Проверьте переменные окружения в Railway
#    Settings → Variables

# 2. Проверьте webhook
curl https://api.telegram.org/bot<TOKEN>/getWebhookInfo

# 3. Пересоздайте webhook
curl -X GET "https://ваш-проект.up.railway.app/api/bot/setup"

# 4. Проверьте логи
railway logs --filter "error"
```

### ❌ Проблема: 502 Bad Gateway

**Решение:**
```bash
# 1. Убедитесь что порт правильный
#    Railway автоматически устанавливает $PORT

# 2. Проверьте что сервер слушает на 0.0.0.0
#    В astro.config.mjs должно быть:
#    server: { host: true, port: 3000 }

# 3. Проверьте логи запуска
railway logs --filter "listen"
```

### ❌ Проблема: Webhook уже установлен на другой URL

**Решение:**
```bash
# Удалите старый webhook
curl -X POST "https://api.telegram.org/bot<TOKEN>/deleteWebhook"

# Установите новый
curl -X GET "https://ваш-проект.up.railway.app/api/bot/setup"
```

---

## 🎯 Чеклист для деплоя

Перед деплоем убедитесь:

- [ ] ✅ Создана ветка `telegram-broadcast-bot`
- [ ] ✅ Все файлы скопированы (кроме `node_modules/`, `dist/`, `.env`)
- [ ] ✅ Файл `railway.json` присутствует
- [ ] ✅ Файл `package.json` содержит команды `build` и `start`
- [ ] ✅ Файл `astro.config.mjs` настроен с адаптером `@astrojs/node`
- [ ] ✅ Файл `env.example` содержит примеры переменных
- [ ] ✅ `.gitignore` содержит `.env`, `node_modules/`, `dist/`
- [ ] ✅ Код закоммичен и запушен в GitHub
- [ ] ✅ В Railway выбрана правильная ветка
- [ ] ✅ Переменные `TELEGRAM_BOT_TOKEN` и `ADMIN_TELEGRAM_ID` установлены
- [ ] ✅ Деплой успешно завершен
- [ ] ✅ Webhook настроен через веб-интерфейс
- [ ] ✅ Бот отвечает на команду `/start`

---

## 📁 Структура проекта для Railway

```
telegram-broadcast-bot/
├── src/
│   ├── components/
│   │   ├── BotManager.tsx
│   │   ├── Instructions.tsx
│   │   └── ui/
│   ├── lib/
│   │   ├── bot.ts              ⭐ Основная логика бота
│   │   ├── bot-context.ts      ⭐ Контекст бота
│   │   ├── bot-conversations.ts ⭐ Диалоги
│   │   ├── bot-menus.ts        ⭐ Меню
│   │   ├── db.ts               ⭐ База данных
│   │   ├── telegram-client.ts  ⭐ Telegram клиент
│   │   └── types.ts
│   ├── pages/
│   │   ├── api/
│   │   │   └── bot/
│   │   │       ├── setup.ts    ⭐ Настройка webhook
│   │   │       └── webhook.ts  ⭐ Обработка сообщений
│   │   └── index.astro         ⭐ Главная страница
│   └── layouts/
│       └── main.astro
├── generated/                   ⭐ Стили Webflow
├── package.json                 ⭐ Зависимости
├── railway.json                 ⭐ Конфиг Railway
├── astro.config.mjs            ⭐ Конфиг Astro
├── tsconfig.json
└── env.example                  ⭐ Пример переменных
```

---

## 🚀 Дополнительные возможности

### Настройка кастомного домена

1. В Railway Dashboard → **Settings** → **Domains**
2. Нажмите **"Custom Domain"**
3. Введите ваш домен: `bot.example.com`
4. Добавьте CNAME запись в DNS:
   ```
   CNAME bot.example.com → ваш-проект.up.railway.app
   ```

### Масштабирование

Railway автоматически масштабирует ваш проект:
- **Вертикальное**: Больше CPU/RAM при нагрузке
- **Горизонтальное**: Несколько инстансов (в railway.json)

### База данных

Если нужна постоянная база данных:

1. В Railway добавьте **PostgreSQL**:
   - **New** → **Database** → **PostgreSQL**

2. Railway автоматически добавит `DATABASE_URL`

3. Обновите `src/lib/db.ts` для использования PostgreSQL

---

## 💡 Полезные команды

```bash
# Просмотр переменных окружения
railway variables

# Подключение к проекту
railway link

# Просмотр логов в реальном времени
railway logs --follow

# Перезапуск сервиса
railway restart

# Откатить на предыдущий деплой
railway rollback

# Локальная разработка с Railway переменными
railway run npm run dev
```

---

## 📞 Поддержка

- **Railway Documentation**: https://docs.railway.app
- **Railway Discord**: https://discord.gg/railway
- **Grammy Documentation**: https://grammy.dev
- **Astro Documentation**: https://docs.astro.build

---

## ✅ Готово!

После выполнения всех шагов у вас будет:

✅ Автоматический деплой при каждом push  
✅ Telegram бот работает 24/7  
✅ Веб-интерфейс для управления  
✅ Логи и мониторинг  
✅ Легкое масштабирование  

**Ваш бот готов к работе! 🎉**
