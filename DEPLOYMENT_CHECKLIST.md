# ✅ Чеклист для деплоя на Railway

## 📦 Подготовлено для деплоя

### ✅ Конфигурационные файлы

- [x] `railway.json` - конфигурация Railway с командами build и start
- [x] `package.json` - обновлен с правильными скриптами для Node.js адаптера
- [x] `astro.config.mjs` - настроен с @astrojs/node адаптером
- [x] `Procfile` - для совместимости с другими платформами
- [x] `.gitignore` - исключает node_modules, dist, .env и другие временные файлы
- [x] `env.example` - пример переменных окружения

### ✅ Документация

- [x] `RAILWAY_DEPLOY.md` - полная инструкция по деплою на Railway
- [x] `DEPLOYMENT_CHECKLIST.md` - этот чеклист

### ✅ Код

- [x] Проект успешно собирается (`npm run build`)
- [x] Используется Node.js адаптер вместо Cloudflare Workers
- [x] Все зависимости установлены
- [x] Telegram бот настроен с webhook поддержкой

---

## 🚀 Шаги для деплоя

### 1. Подготовка Git репозитория

```bash
# Создайте новую ветку
git checkout -b telegram-broadcast-bot

# Добавьте все файлы
git add .

# Коммит
git commit -m "feat: prepare for Railway deployment"

# Пуш
git push origin telegram-broadcast-bot
```

### 2. Настройка Railway

**Обязательные переменные окружения:**

```env
TELEGRAM_BOT_TOKEN=ваш_токен_от_BotFather
ADMIN_TELEGRAM_ID=ваш_telegram_id
NODE_ENV=production
```

**Как получить:**

1. **TELEGRAM_BOT_TOKEN**:
   - Откройте [@BotFather](https://t.me/BotFather)
   - Отправьте `/newbot`
   - Следуйте инструкциям
   - Скопируйте токен (формат: `123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11`)

2. **ADMIN_TELEGRAM_ID**:
   - Откройте [@userinfobot](https://t.me/userinfobot)
   - Отправьте `/start`
   - Скопируйте ваш ID (формат: `123456789`)

### 3. Настройка в Railway Dashboard

1. **New Project** → **Deploy from GitHub repo**
2. Выберите репозиторий
3. **Branch**: `telegram-broadcast-bot` ⭐
4. **Root Directory**: `/` (если проект в корне)
5. Добавьте переменные окружения (см. выше)
6. Railway автоматически начнет деплой

### 4. После успешного деплоя

1. Получите URL: `https://ваш-проект.up.railway.app`
2. Откройте URL в браузере
3. Настройте webhook через веб-интерфейс
4. Проверьте бота: отправьте `/start` в Telegram

---

## 🔍 Проверка перед деплоем

### Локальная проверка

```bash
# 1. Установка зависимостей
npm install

# 2. Сборка проекта
npm run build

# 3. Проверка что сборка прошла успешно
ls -la dist/

# Должны быть папки:
# - dist/server/
# - dist/client/
```

### Проверка файлов

```bash
# Убедитесь что эти файлы существуют:
ls railway.json           # ✅ Должен быть
ls package.json          # ✅ Должен быть
ls astro.config.mjs      # ✅ Должен быть
ls Procfile              # ✅ Должен быть
ls env.example           # ✅ Должен быть

# Убедитесь что этих файлов НЕТ:
ls .env                  # ❌ НЕ должен быть в git!
ls -d node_modules/      # ❌ НЕ должен быть в git!
ls -d dist/              # ❌ НЕ должен быть в git!
```

### Проверка .gitignore

```bash
# Убедитесь что .gitignore содержит:
cat .gitignore | grep -E "(\.env|node_modules|dist)"

# Должен вывести:
# .env
# node_modules/
# dist/
```

---

## 📊 Ожидаемые результаты

### Успешный деплой

```
✅ Build completed
✅ Server started
✅ Listening on port $PORT
✅ Webhook configured
```

### Лог успешного запуска

```
Building...
Installing dependencies...
Running build command: npm install && npm run build
Build completed in 45s
Starting server: npm run start
Server listening on 0.0.0.0:3000
```

### Проверка работы

1. **Веб-интерфейс**: `https://ваш-проект.up.railway.app` - должна открыться красивая страница
2. **API setup**: `https://ваш-проект.up.railway.app/api/bot/setup` - должен вернуть JSON с успехом
3. **Telegram бот**: отправьте `/start` - должен ответить с меню

---

## 🐛 Troubleshooting

### Проблема: Build failed

**Симптомы:**
```
Error: Cannot find module '@astrojs/node'
```

**Решение:**
```bash
# Убедитесь что @astrojs/node в dependencies
cat package.json | grep "@astrojs/node"

# Должно быть:
# "@astrojs/node": "^9.5.1"
```

### Проблема: Server not starting

**Симптомы:**
```
Error: listen EADDRINUSE :::3000
```

**Решение:**
Railway автоматически устанавливает переменную `PORT`. Убедитесь что в `package.json`:
```json
"preview": "astro preview --host 0.0.0.0 --port $PORT"
```

### Проблема: Webhook не настраивается

**Симптомы:**
```
Failed to set webhook
```

**Решение:**
1. Проверьте что `TELEGRAM_BOT_TOKEN` правильный
2. Проверьте что URL доступен извне
3. Пересоздайте webhook:
   ```bash
   curl -X POST "https://api.telegram.org/bot<TOKEN>/deleteWebhook"
   curl -X GET "https://ваш-проект.up.railway.app/api/bot/setup"
   ```

---

## 📝 Финальный чеклист

Перед деплоем убедитесь:

- [ ] ✅ Создана ветка `telegram-broadcast-bot`
- [ ] ✅ Все файлы добавлены в git (кроме .env, node_modules, dist)
- [ ] ✅ `.gitignore` настроен правильно
- [ ] ✅ `railway.json` присутствует
- [ ] ✅ `package.json` содержит правильные команды
- [ ] ✅ `astro.config.mjs` использует Node.js адаптер
- [ ] ✅ `env.example` создан для примера
- [ ] ✅ Локальная сборка успешна (`npm run build`)
- [ ] ✅ Код закоммичен и запушен
- [ ] ✅ В Railway выбрана правильная ветка
- [ ] ✅ Переменные окружения установлены в Railway
- [ ] ✅ Деплой успешно завершен
- [ ] ✅ Webhook настроен
- [ ] ✅ Бот отвечает в Telegram

---

## 🎉 Готово!

Если все пункты отмечены, ваш бот готов к работе на Railway!

**Проверьте:**
1. Откройте бота в Telegram
2. Отправьте `/start`
3. Убедитесь что бот отвечает

**Автоматический деплой:**
Теперь каждый push в ветку `telegram-broadcast-bot` будет автоматически деплоиться на Railway! 🚀

**Дополнительная информация:**
- Подробная инструкция: `RAILWAY_DEPLOY.md`
- Общая информация: `README.md`
- Быстрый старт: `QUICKSTART.md`
