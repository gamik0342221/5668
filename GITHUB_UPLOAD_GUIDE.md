# 📤 Загрузка проекта в новый GitHub репозиторий

## 🚀 Быстрый способ (3 команды)

```bash
# 1. Инициализируйте git и добавьте файлы
git init
git add .
git commit -m "feat: initial commit - Telegram Broadcast Bot"

# 2. Создайте репозиторий на GitHub (через браузер), затем:
git remote add origin https://github.com/ваш-username/название-репозитория.git
git branch -M main
git push -u origin main
```

---

## 📋 Пошаговая инструкция

### Шаг 1: Создайте новый репозиторий на GitHub

1. **Перейдите на GitHub**: https://github.com/new
2. **Заполните форму**:
   - **Repository name**: `telegram-broadcast-bot` (или любое название)
   - **Description**: "Telegram bot for mass broadcasting with subscription system"
   - **Visibility**: Private ⭐ (рекомендуется для ботов)
   - **НЕ добавляйте**: ❌ README, ❌ .gitignore, ❌ license
3. **Нажмите**: "Create repository"
4. **Скопируйте URL**: `https://github.com/ваш-username/telegram-broadcast-bot.git`

---

### Шаг 2: Подготовьте проект локально

#### A. Скачайте проект из sandbox

Если проект у вас локально, пропустите этот шаг.

Если нужно скачать из sandbox:
```bash
# Создайте папку для проекта
mkdir telegram-broadcast-bot
cd telegram-broadcast-bot

# Скопируйте все файлы из sandbox сюда
# (используйте ваш метод: scp, download zip, etc.)
```

#### B. Проверьте структуру проекта

```bash
# Убедитесь что есть важные файлы:
ls -la

# Должны быть:
# ✅ package.json
# ✅ railway.json
# ✅ astro.config.mjs
# ✅ tsconfig.json
# ✅ .gitignore
# ✅ env.example
# ✅ src/
# ✅ generated/

# НЕ должны быть:
# ❌ .env
# ❌ node_modules/
# ❌ dist/
```

#### C. Проверьте .gitignore

```bash
cat .gitignore
```

Убедитесь что содержит:
```
node_modules/
dist/
.env
.env.local
.env.production
```

---

### Шаг 3: Инициализируйте Git

```bash
# Перейдите в папку проекта
cd telegram-broadcast-bot

# Инициализируйте git
git init

# Проверьте что git инициализирован
ls -la .git
```

---

### Шаг 4: Добавьте файлы в Git

```bash
# Добавьте все файлы
git add .

# Проверьте что будет добавлено
git status

# ВАЖНО: Убедитесь что .env НЕ в списке!
# Если .env есть в списке:
git rm --cached .env
echo ".env" >> .gitignore
git add .gitignore

# Создайте первый коммит
git commit -m "feat: initial commit - Telegram Broadcast Bot

- Add complete bot functionality
- Add web interface for management
- Add admin panel
- Add subscription system
- Add Railway deployment configuration
- Add comprehensive documentation"
```

---

### Шаг 5: Подключите GitHub репозиторий

```bash
# Добавьте remote (замените URL на ваш)
git remote add origin https://github.com/ваш-username/telegram-broadcast-bot.git

# Проверьте что remote добавлен
git remote -v

# Должно вывести:
# origin  https://github.com/ваш-username/telegram-broadcast-bot.git (fetch)
# origin  https://github.com/ваш-username/telegram-broadcast-bot.git (push)
```

---

### Шаг 6: Запушьте код на GitHub

```bash
# Переименуйте ветку в main (если нужно)
git branch -M main

# Запушьте код
git push -u origin main

# Введите ваши GitHub credentials если попросит
```

---

### Шаг 7: Проверьте на GitHub

1. Откройте: `https://github.com/ваш-username/telegram-broadcast-bot`
2. Убедитесь что все файлы загружены
3. Проверьте что `.env` НЕ загружен (его не должно быть!)

---

## 🎯 Полный скрипт (скопируйте и выполните)

```bash
#!/bin/bash

# НАСТРОЙТЕ ЭТИ ПЕРЕМЕННЫЕ:
GITHUB_USERNAME="ваш-username"
REPO_NAME="telegram-broadcast-bot"

# ===========================================

echo "📦 Uploading Telegram Broadcast Bot to GitHub"
echo "=============================================="
echo ""

# Проверка что мы в правильной папке
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found!"
    echo "   Make sure you're in the project directory"
    exit 1
fi

# Инициализация git
echo "1️⃣ Initializing git..."
git init
echo "✅ Git initialized"
echo ""

# Проверка .env
echo "2️⃣ Checking .env..."
if [ -f ".env" ]; then
    echo "⚠️  Found .env file - adding to .gitignore"
    echo ".env" >> .gitignore
fi
echo "✅ .env protected"
echo ""

# Добавление файлов
echo "3️⃣ Adding files..."
git add .
echo "✅ Files added"
echo ""

# Коммит
echo "4️⃣ Creating commit..."
git commit -m "feat: initial commit - Telegram Broadcast Bot

- Add complete bot functionality
- Add web interface for management
- Add admin panel
- Add subscription system
- Add Railway deployment configuration
- Add comprehensive documentation"
echo "✅ Commit created"
echo ""

# Добавление remote
echo "5️⃣ Adding GitHub remote..."
git remote add origin "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"
echo "✅ Remote added"
echo ""

# Переименование ветки
echo "6️⃣ Renaming branch to main..."
git branch -M main
echo "✅ Branch renamed"
echo ""

# Пуш
echo "7️⃣ Pushing to GitHub..."
echo "   (You may need to enter your GitHub credentials)"
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "=============================================="
    echo "✅ Successfully uploaded to GitHub!"
    echo "=============================================="
    echo ""
    echo "🔗 Repository URL:"
    echo "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo "📋 Next steps:"
    echo "   1. Go to https://railway.app"
    echo "   2. Create new project"
    echo "   3. Deploy from GitHub repo"
    echo "   4. Select: ${GITHUB_USERNAME}/${REPO_NAME}"
    echo "   5. Add environment variables"
    echo "   6. Deploy!"
    echo ""
    echo "📚 Full Railway instructions: RAILWAY_DEPLOY.md"
    echo ""
else
    echo ""
    echo "❌ Push failed!"
    echo "   Make sure:"
    echo "   1. Repository exists on GitHub"
    echo "   2. You have push access"
    echo "   3. GitHub credentials are correct"
    echo ""
fi
```

**Использование:**

1. Сохраните скрипт как `upload-to-github.sh`
2. Отредактируйте переменные в начале:
   ```bash
   GITHUB_USERNAME="ваш-username"
   REPO_NAME="telegram-broadcast-bot"
   ```
3. Сделайте исполняемым и запустите:
   ```bash
   chmod +x upload-to-github.sh
   ./upload-to-github.sh
   ```

---

## 🔐 Аутентификация на GitHub

### Вариант 1: Personal Access Token (рекомендуется)

1. **Создайте токен**: https://github.com/settings/tokens
2. **Нажмите**: "Generate new token" → "Generate new token (classic)"
3. **Настройте**:
   - Note: `Railway Deploy Bot`
   - Expiration: `90 days` или `No expiration`
   - Scopes: ✅ `repo` (полный доступ)
4. **Сгенерируйте** и скопируйте токен
5. **При пуше используйте** токен вместо пароля:
   ```
   Username: ваш-username
   Password: ghp_ваш_токен_здесь
   ```

### Вариант 2: SSH ключ

```bash
# Сгенерируйте SSH ключ
ssh-keygen -t ed25519 -C "your_email@example.com"

# Добавьте в ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# Скопируйте публичный ключ
cat ~/.ssh/id_ed25519.pub

# Добавьте в GitHub:
# https://github.com/settings/keys → New SSH key

# Используйте SSH URL вместо HTTPS:
git remote set-url origin git@github.com:username/repo.git
```

---

## 📊 Структура репозитория после загрузки

```
telegram-broadcast-bot/
├── .github/              (опционально - для CI/CD)
├── generated/            ✅ Webflow стили
├── src/
│   ├── components/       ✅ React компоненты
│   ├── lib/             ✅ Логика бота
│   ├── pages/           ✅ Astro страницы
│   ├── layouts/         ✅ Layouts
│   └── styles/          ✅ Стили
├── .gitignore           ✅ Исключения
├── astro.config.mjs     ✅ Конфиг Astro
├── package.json         ✅ Зависимости
├── railway.json         ✅ Конфиг Railway
├── Procfile            ✅ Процессы
├── tsconfig.json        ✅ TypeScript
├── env.example          ✅ Пример переменных
├── README.md            ✅ Документация
├── RAILWAY_DEPLOY.md    ✅ Инструкция деплоя
└── другие .md файлы     ✅ Доп. документация
```

---

## ⚠️ Важные моменты безопасности

### ❌ НИКОГДА не загружайте:

```
❌ .env                    # Содержит секреты!
❌ node_modules/          # Слишком большой
❌ dist/                  # Генерируется при сборке
❌ .wrangler/             # Локальные данные
❌ *.log                  # Логи
❌ sessions/              # Данные сессий
❌ *.session              # Telegram сессии
```

### ✅ ВСЕГДА проверяйте перед пушем:

```bash
# Проверьте что будет загружено
git status

# Проверьте что .env исключен
git ls-files | grep .env
# Должно быть пусто!

# Посмотрите последний коммит
git show --name-only
```

---

## 🐛 Troubleshooting

### Проблема: "remote: Repository not found"

**Решение:**
1. Убедитесь что репозиторий создан на GitHub
2. Проверьте URL:
   ```bash
   git remote -v
   ```
3. Проверьте что у вас есть доступ к репозиторию

### Проблема: "failed to push some refs"

**Решение:**
```bash
# Попробуйте форсированный пуш (только для нового репозитория!)
git push -u origin main --force

# Или если репозиторий не пустой:
git pull origin main --rebase
git push -u origin main
```

### Проблема: "Authentication failed"

**Решение:**
1. Используйте Personal Access Token вместо пароля
2. Или настройте SSH ключ (см. выше)

### Проблема: ".env случайно загружен"

**Решение:**
```bash
# Удалите .env из git (но сохраните локально)
git rm --cached .env

# Убедитесь что он в .gitignore
echo ".env" >> .gitignore

# Закоммитьте изменения
git add .gitignore
git commit -m "security: remove .env from git"

# Запушьте
git push origin main

# ⚠️ ВАЖНО: Смените все секреты которые были в .env!
# Токены, пароли, ключи - все нужно пересоздать!
```

---

## 🎉 После успешной загрузки

### Следующие шаги:

1. **✅ Проверьте репозиторий на GitHub**
   - Все ли файлы на месте?
   - .env отсутствует?

2. **🚂 Деплой на Railway**
   - Следуйте инструкции: `RAILWAY_DEPLOY.md`
   - Или быстрый старт:
     1. https://railway.app → New Project
     2. Deploy from GitHub repo
     3. Выберите репозиторий
     4. Добавьте переменные окружения
     5. Deploy!

3. **🤖 Настройте webhook**
   - После деплоя откройте ваш Railway URL
   - Настройте webhook через веб-интерфейс
   - Протестируйте бота

4. **📊 Мониторинг**
   - Смотрите логи в Railway Dashboard
   - Проверяйте статус деплоя
   - Тестируйте функционал

---

## 📝 Шпаргалка Git команд

```bash
# Статус проекта
git status

# Добавить все изменения
git add .

# Добавить конкретный файл
git add src/lib/bot.ts

# Коммит
git commit -m "update: описание изменений"

# Пуш
git push origin main

# Посмотреть историю
git log --oneline

# Посмотреть изменения
git diff

# Отменить изменения в файле (до add)
git checkout -- filename

# Удалить файл из git (но оставить локально)
git rm --cached filename

# Посмотреть remote
git remote -v

# Изменить remote URL
git remote set-url origin https://новый-url.git
```

---

## ✅ Финальный чеклист

Перед загрузкой на GitHub:

- [ ] Создан новый репозиторий на GitHub
- [ ] Скопирован URL репозитория
- [ ] Проверен .gitignore (содержит .env, node_modules, dist)
- [ ] Файл .env НЕ будет загружен
- [ ] Все важные файлы присутствуют (package.json, railway.json, etc.)
- [ ] Git инициализирован (`git init`)
- [ ] Файлы добавлены (`git add .`)
- [ ] Создан коммит (`git commit`)
- [ ] Добавлен remote (`git remote add origin`)
- [ ] Код запушен (`git push -u origin main`)
- [ ] Репозиторий проверен на GitHub
- [ ] .env отсутствует в репозитории

После загрузки:

- [ ] Перейти к деплою на Railway (`RAILWAY_DEPLOY.md`)

---

**Готово! Ваш код в безопасности на GitHub и готов к деплою! 🎉**
