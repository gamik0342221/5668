# 📤 Загрузка на GitHub - Пошаговая инструкция

## Способ 1: Автоматический (Рекомендуется) ⭐

### Шаг 1: Получите Personal Access Token

1. **Откройте страницу создания токена:**
   ```
   https://github.com/settings/tokens/new
   ```

2. **Заполните форму:**
   - **Note:** `Telegram Bot Upload`
   - **Expiration:** `90 days` (или выберите свой срок)
   - **Select scopes:** 
     - ✅ Отметьте **`repo`** (Full control of private repositories)
   
3. **Нажмите:** `Generate token`

4. **ВАЖНО:** Скопируйте токен! Он больше не покажется!
   ```
   ghp_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```

### Шаг 2: Создайте репозиторий на GitHub

1. **Откройте:**
   ```
   https://github.com/new
   ```

2. **Заполните:**
   - **Repository name:** `telegram-broadcast-bot` (или свое название)
   - **Description:** `Telegram Broadcast Bot with Admin Panel`
   - **Public/Private:** Выберите на ваше усмотрение
   
3. **НЕ добавляйте:**
   - ❌ README file
   - ❌ .gitignore
   - ❌ license
   
4. **Нажмите:** `Create repository`

### Шаг 3: Запустите скрипт загрузки

```bash
./quick-upload.sh
```

**Скрипт спросит:**

1. **GitHub username:** Введите ваш username
   ```
   Ваш GitHub username: yourusername
   ```

2. **Название репозитория:** Введите название (из шага 2)
   ```
   Название репозитория: telegram-broadcast-bot
   ```

3. **GitHub токен:** Вставьте токен (из шага 1)
   ```
   Введите токен: [токен не отобразится при вводе]
   ```

4. **Подтверждение:** Проверьте данные и нажмите `y`

**Скрипт автоматически:**
- ✅ Инициализирует git
- ✅ Добавит все файлы
- ✅ Создаст коммит
- ✅ Загрузит на GitHub
- ✅ Очистит токен из конфигурации

### Шаг 4: Готово! 🎉

Откройте ваш репозиторий:
```
https://github.com/yourusername/telegram-broadcast-bot
```

---

## Способ 2: Вручную через командную строку

### Шаг 1: Инициализация Git

```bash
# Инициализировать репозиторий
git init

# Установить ветку main
git branch -M main
```

### Шаг 2: Добавить файлы

```bash
# Добавить все файлы
git add .

# Проверить что добавлено
git status
```

### Шаг 3: Создать коммит

```bash
# Создать коммит
git commit -m "🤖 Telegram Broadcast Bot v2.0 - Initial commit"
```

### Шаг 4: Добавить remote

Создайте репозиторий на GitHub (см. способ 1, шаг 2), затем:

```bash
# Добавить remote (замените на свои данные)
git remote add origin https://github.com/USERNAME/REPO_NAME.git
```

### Шаг 5: Загрузить на GitHub

```bash
# Push
git push -u origin main
```

GitHub попросит авторизоваться:
- Введите username
- Вместо пароля используйте Personal Access Token

---

## Способ 3: GitHub Desktop (Самый простой)

### Шаг 1: Установите GitHub Desktop

Скачайте с официального сайта:
```
https://desktop.github.com/
```

### Шаг 2: Авторизуйтесь

1. Откройте GitHub Desktop
2. File → Options → Accounts
3. Sign in to GitHub.com
4. Авторизуйтесь в браузере

### Шаг 3: Добавьте репозиторий

1. **File → Add Local Repository**
2. Выберите папку с проектом
3. Если появится ошибка "not a git repository":
   - Нажмите **"Create a repository"**
   - Заполните Name
   - Уберите галочку "Initialize with README"
   - Нажмите **"Create Repository"**

### Шаг 4: Создайте коммит

1. В левой панели увидите список файлов
2. Убедитесь что все нужные файлы выбраны
3. Внизу введите:
   - **Summary:** `Initial commit`
   - **Description:** `Telegram Broadcast Bot v2.0 with Admin Panel`
4. Нажмите **"Commit to main"**

### Шаг 5: Опубликуйте на GitHub

1. Нажмите **"Publish repository"** вверху
2. Заполните:
   - **Name:** `telegram-broadcast-bot`
   - **Description:** `Telegram Broadcast Bot with Admin Panel`
   - **Keep this code private:** выберите по желанию
3. Нажмите **"Publish Repository"**

### Готово! 🎉

Откройте в браузере:
**Repository → View on GitHub**

---

## Способ 4: GitHub CLI (для продвинутых)

### Шаг 1: Установите GitHub CLI

**macOS:**
```bash
brew install gh
```

**Windows:**
```bash
winget install --id GitHub.cli
```

**Linux:**
```bash
# См. https://github.com/cli/cli/blob/trunk/docs/install_linux.md
```

### Шаг 2: Авторизуйтесь

```bash
gh auth login
```

Выберите:
- **GitHub.com**
- **HTTPS**
- **Login with a web browser**

### Шаг 3: Создайте репозиторий и загрузите

```bash
# Инициализация
git init
git add .
git commit -m "Initial commit"

# Создание репозитория и push
gh repo create telegram-broadcast-bot --public --source=. --push
```

Или интерактивно:
```bash
gh repo create
```

---

## 🎯 После загрузки

### 1. Проверьте репозиторий

Откройте на GitHub и убедитесь что:
- ✅ Все файлы загружены
- ✅ README.md отображается
- ✅ Нет файлов .env или токенов
- ✅ node_modules не загружен

### 2. Добавьте описание

1. Перейдите в Settings репозитория
2. В разделе "About" нажмите ⚙️
3. Добавьте:
   - **Description:** `Telegram Broadcast Bot with Web Admin Panel`
   - **Website:** ваш Railway URL (если уже развернут)
   - **Topics:** `telegram`, `bot`, `broadcast`, `admin-panel`, `astro`, `typescript`

### 3. Настройте README.md

GitHub автоматически покажет ваш README.md на главной странице.

### 4. (Опционально) Добавьте GitHub Actions

Создайте `.github/workflows/deploy.yml` для автодеплоя.

---

## 🔒 Безопасность

### Что НЕ загружается (в .gitignore):

```
❌ node_modules/          - Зависимости (слишком большие)
❌ dist/                  - Билд (генерируется автоматически)
❌ .env*                  - Секреты и токены
❌ .railway-info.txt      - Конфиденциальная информация
❌ *.log                  - Логи
❌ sessions/              - Данные сессий
```

### Проверка перед загрузкой:

```bash
# Проверить что будет загружено
git status

# Проверить что игнорируется
git status --ignored
```

### Если случайно загрузили секреты:

1. **Удалите из истории:**
   ```bash
   git filter-branch --force --index-filter \
     "git rm --cached --ignore-unmatch .env" \
     --prune-empty --tag-name-filter cat -- --all
   ```

2. **Force push:**
   ```bash
   git push origin --force --all
   ```

3. **ВАЖНО:** Смените все секреты!
   - Новый TELEGRAM_BOT_TOKEN
   - Новый ADMIN_TOKEN
   - Обновите в Railway

---

## 🆘 Решение проблем

### Ошибка: "remote: Repository not found"

**Причина:** Репозиторий не создан или неверное название

**Решение:**
1. Проверьте что репозиторий создан на GitHub
2. Проверьте username и название
3. Убедитесь что имеете доступ

### Ошибка: "remote: Permission denied"

**Причина:** Неверный токен или нет прав

**Решение:**
1. Проверьте Personal Access Token
2. Убедитесь что выбран scope `repo`
3. Проверьте что токен не истек

### Ошибка: "failed to push some refs"

**Причина:** На GitHub есть изменения, которых нет локально

**Решение:**
```bash
# Получить изменения с GitHub
git pull origin main --rebase

# Попробовать снова
git push origin main
```

### Ошибка: "fatal: not a git repository"

**Причина:** Git не инициализирован

**Решение:**
```bash
git init
git add .
git commit -m "Initial commit"
```

---

## 💡 Полезные команды Git

```bash
# Статус репозитория
git status

# История коммитов
git log --oneline

# Просмотр remote
git remote -v

# Изменить remote URL
git remote set-url origin NEW_URL

# Удалить remote
git remote remove origin

# Отменить последний коммит (сохранив изменения)
git reset --soft HEAD~1

# Отменить все локальные изменения
git reset --hard HEAD

# Создать новую ветку
git checkout -b feature-name

# Вернуться на main
git checkout main
```

---

## 🎊 Готово!

Теперь ваш бот на GitHub!

**Следующие шаги:**
1. ⭐ Поставьте звезду своему репозиторию
2. 📝 Напишите хорошее описание
3. 🚀 Разверните на Railway
4. 📢 Поделитесь с друзьями!

---

**Вопросы?** Смотрите FAQ.md или создайте Issue на GitHub!
