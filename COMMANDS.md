# ⚡ Быстрые команды

Шпаргалка по всем командам и скриптам проекта.

---

## 🚀 Деплой и установка

### Быстрая установка на Railway

```bash
# Автоматическая настройка (рекомендуется)
./QUICK_RAILWAY_SETUP.sh

# Или вручную
railway login
railway init
railway up
```

### Установка Railway CLI

```bash
# npm
npm install -g @railway/cli

# или curl
curl -fsSL https://railway.app/install.sh | sh
```

---

## 🔧 Railway команды

### Основные

```bash
# Вход
railway login

# Создать проект
railway init

# Деплой
railway up

# Статус
railway status

# Логи (в реальном времени)
railway logs --follow

# Просто логи
railway logs

# Открыть в браузере
railway open

# Перезапуск
railway restart
```

### Переменные окружения

```bash
# Список всех переменных
railway variables

# Установить переменную
railway variables set KEY=value

# Установить несколько
railway variables set KEY1=value1 KEY2=value2

# Удалить переменную
railway variables delete KEY
```

### Домен

```bash
# Получить домен
railway domain

# Добавить кастомный домен
railway domain add yourdomain.com
```

---

## 🤖 Команды бота (Telegram)

### Для всех пользователей

```
/start          Запуск бота
/menu           Главное меню
/subscription   Управление подпиской
/help           Справка
/id             Узнать свой Telegram ID
```

### Для администраторов

```
/admin          Админ-панель в боте
```

---

## 🛠️ NPM скрипты

### Разработка

```bash
# Запуск dev сервера
npm run dev

# Сборка
npm run build

# Предпросмотр продакшн версии
npm run preview

# Проверка типов
npm run astro check
```

### Установка

```bash
# Установить зависимости
npm install

# Чистая установка
npm ci

# Обновить зависимости
npm update
```

---

## 🔍 Диагностика

### Основной скрипт диагностики

```bash
# Полная проверка
./diagnose-bot.sh

# Сделать исполняемым (если нужно)
chmod +x diagnose-bot.sh
```

**Проверяет:**
- ✅ Валидность токена бота
- ✅ Доступность Railway приложения
- ✅ Статус webhook
- ✅ Настраивает webhook автоматически

### Проверка вручную

```bash
# Проверить токен бота
curl "https://api.telegram.org/bot<TOKEN>/getMe"

# Проверить webhook
curl "https://api.telegram.org/bot<TOKEN>/getWebhookInfo"

# Установить webhook
curl -X POST "https://api.telegram.org/bot<TOKEN>/setWebhook?url=<YOUR_URL>/api/bot/webhook"

# Удалить webhook
curl -X POST "https://api.telegram.org/bot<TOKEN>/deleteWebhook"
```

---

## 📤 Git команды

### Быстрая загрузка на GitHub

```bash
# Автоматическая загрузка
./quick-upload.sh

# Или полная версия
./upload-to-github.sh
```

### Вручную

```bash
# Инициализация
git init

# Добавить все файлы
git add .

# Коммит
git commit -m "Your message"

# Добавить remote
git remote add origin https://github.com/username/repo.git

# Push
git push -u origin main
```

### Полезные команды

```bash
# Статус
git status

# История
git log --oneline

# Откатить изменения
git reset --hard HEAD

# Новая ветка
git checkout -b feature-name

# Merge
git merge feature-name

# Удалить ветку
git branch -d feature-name
```

---

## 🔐 Генерация токенов

### Admin Token

```bash
# OpenSSL (рекомендуется)
openssl rand -base64 32

# Или hex
openssl rand -hex 32

# Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### Для паролей

```bash
# 20 символов
openssl rand -base64 20

# 64 символа
openssl rand -base64 64
```

---

## 📊 Мониторинг

### Логи Railway

```bash
# В реальном времени
railway logs --follow

# Последние 100 строк
railway logs --tail 100

# С фильтром
railway logs | grep ERROR

# Сохранить в файл
railway logs > logs.txt
```

### Системные команды

```bash
# Использование памяти
free -h

# Использование диска
df -h

# Процессы
ps aux | grep node

# Порты
netstat -tulpn | grep LISTEN
```

---

## 🧪 Тестирование

### Curl запросы

```bash
# Проверить главную страницу
curl https://your-app.railway.app/

# Проверить API
curl https://your-app.railway.app/api/bot/setup

# Проверить webhook
curl -X POST https://your-app.railway.app/api/bot/webhook \
  -H "Content-Type: application/json" \
  -d '{"test": true}'

# Админ API (с токеном)
curl https://your-app.railway.app/api/admin/stats \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

### Тест бота

```bash
# Отправить сообщение боту
curl -X POST "https://api.telegram.org/bot<TOKEN>/sendMessage" \
  -H "Content-Type: application/json" \
  -d '{"chat_id": YOUR_ID, "text": "Test message"}'
```

---

## 🧹 Очистка

### Локальная очистка

```bash
# Удалить node_modules
rm -rf node_modules

# Удалить dist
rm -rf dist

# Удалить .astro
rm -rf .astro

# Всё вместе
rm -rf node_modules dist .astro

# Чистая переустановка
rm -rf node_modules package-lock.json
npm install
```

### Railway очистка

```bash
# Удалить проект
railway delete

# Выйти
railway logout

# Сбросить линк
railway unlink
```

---

## 📝 Переменные окружения

### Установка через Railway CLI

```bash
# Bot token
railway variables set TELEGRAM_BOT_TOKEN="your_token"

# Admin ID
railway variables set ADMIN_TELEGRAM_ID="123456789"

# Admin token
railway variables set ADMIN_TOKEN="your_admin_token"

# Все сразу
railway variables set \
  TELEGRAM_BOT_TOKEN="your_token" \
  ADMIN_TELEGRAM_ID="123456789" \
  ADMIN_TOKEN="your_admin_token"
```

### Проверка

```bash
# Показать все переменные
railway variables

# Проверить конкретную
railway variables | grep TELEGRAM
```

---

## 🔄 Обновление проекта

### Обновление кода

```bash
# Получить изменения
git pull origin main

# Установить зависимости
npm install

# Собрать
npm run build

# Деплой
railway up
```

### Обновление зависимостей

```bash
# Проверить устаревшие
npm outdated

# Обновить все
npm update

# Обновить конкретный пакет
npm update astro

# Установить последнюю версию
npm install astro@latest
```

---

## 🚨 Экстренные команды

### Бот не работает

```bash
# 1. Проверить логи
railway logs --follow

# 2. Перезапустить
railway restart

# 3. Диагностика
./diagnose-bot.sh

# 4. Пересоздать webhook
curl -X POST "https://api.telegram.org/bot<TOKEN>/setWebhook?url=<URL>/api/bot/webhook"
```

### Откат версии

```bash
# Откат последнего коммита
git reset --hard HEAD~1
git push -f origin main

# Откат к конкретному коммиту
git reset --hard COMMIT_HASH
git push -f origin main
```

### Полная переустановка

```bash
# 1. Очистка
rm -rf node_modules package-lock.json dist .astro

# 2. Установка
npm install

# 3. Сборка
npm run build

# 4. Деплой
railway up
```

---

## 📚 Справка

### Документация

```bash
# Открыть README
cat README.md | less

# Поиск в документации
grep -r "keyword" *.md

# Список всех .md файлов
ls -la *.md
```

### Полезные ссылки

- Railway Dashboard: https://railway.app/dashboard
- Telegram Bot API: https://core.telegram.org/bots/api
- Astro Docs: https://docs.astro.build
- Grammy Docs: https://grammy.dev

---

## 💡 Шпаргалки

### Права файлов

```bash
# Сделать скрипт исполняемым
chmod +x script.sh

# Все .sh файлы
chmod +x *.sh

# Вернуть права
chmod 644 file.txt
```

### Поиск файлов

```bash
# Найти файл по имени
find . -name "filename"

# Найти все .ts файлы
find . -name "*.ts"

# Поиск по содержимому
grep -r "text" .
```

### Размеры

```bash
# Размер папки
du -sh folder/

# Размер всех папок
du -sh */

# Сортировка по размеру
du -sh * | sort -h
```

---

## 🎯 Быстрый старт (копипаста)

### Первая установка

```bash
# 1. Установка Railway CLI
npm install -g @railway/cli

# 2. Вход
railway login

# 3. Автоматическая настройка
./QUICK_RAILWAY_SETUP.sh
```

### После изменений

```bash
# Коммит и деплой
git add .
git commit -m "Update"
git push origin main
railway up
```

### Проверка работы

```bash
# Проверить всё
./diagnose-bot.sh

# Посмотреть логи
railway logs --follow
```

---

**Сохраните этот файл для быстрого доступа к командам!** 📌
