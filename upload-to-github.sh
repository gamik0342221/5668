#!/bin/bash

# ========================================
# Telegram Broadcast Bot - GitHub Upload Script
# ========================================

echo ""
echo "📤 Загрузка Telegram Broadcast Bot на GitHub"
echo "=============================================="
echo ""

# Цвета
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

# Запрос данных
echo -e "${BLUE}Введите данные для GitHub:${NC}"
echo ""
read -p "Ваш GitHub username: " GITHUB_USERNAME
read -p "Название репозитория (например: telegram-broadcast-bot): " REPO_NAME

echo ""
echo -e "${YELLOW}⚠️  ВАЖНО: Перед запуском убедитесь что:${NC}"
echo "   1. Вы создали пустой репозиторий на GitHub: https://github.com/new"
echo "   2. Репозиторий: ${GITHUB_USERNAME}/${REPO_NAME}"
echo "   3. Без README, .gitignore, license"
echo ""
read -p "Репозиторий создан и готов? (y/n): " confirm

if [ "$confirm" != "y" ]; then
    echo ""
    echo "Создайте репозиторий и запустите скрипт снова"
    exit 0
fi

echo ""
echo "=============================================="
echo "Начинаем загрузку..."
echo "=============================================="
echo ""

# Проверка package.json
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json не найден!${NC}"
    echo "   Убедитесь что вы в папке проекта"
    exit 1
fi

# Шаг 1: Проверка .git
echo -e "${BLUE}1️⃣ Проверка Git...${NC}"
if [ -d ".git" ]; then
    echo -e "${YELLOW}⚠️  Git уже инициализирован${NC}"
    read -p "Удалить существующий .git и начать заново? (y/n): " reset_git
    if [ "$reset_git" = "y" ]; then
        rm -rf .git
        git init
        echo -e "${GREEN}✅ Git переинициализирован${NC}"
    fi
else
    git init
    echo -e "${GREEN}✅ Git инициализирован${NC}"
fi
echo ""

# Шаг 2: Проверка .env
echo -e "${BLUE}2️⃣ Проверка .env...${NC}"
if [ -f ".env" ]; then
    echo -e "${YELLOW}⚠️  Найден .env файл${NC}"
    if ! grep -q "^\.env$" .gitignore; then
        echo ".env" >> .gitignore
        echo -e "${GREEN}✅ .env добавлен в .gitignore${NC}"
    else
        echo -e "${GREEN}✅ .env уже в .gitignore${NC}"
    fi
else
    echo -e "${GREEN}✅ .env файла нет (это хорошо)${NC}"
fi
echo ""

# Шаг 3: Проверка важных файлов
echo -e "${BLUE}3️⃣ Проверка важных файлов...${NC}"
REQUIRED_FILES=("package.json" "railway.json" "astro.config.mjs" "src")
MISSING_FILES=()

for file in "${REQUIRED_FILES[@]}"; do
    if [ -e "$file" ]; then
        echo -e "${GREEN}  ✅ $file${NC}"
    else
        echo -e "${RED}  ❌ $file${NC}"
        MISSING_FILES+=("$file")
    fi
done

if [ ${#MISSING_FILES[@]} -ne 0 ]; then
    echo ""
    echo -e "${RED}❌ Отсутствуют важные файлы!${NC}"
    exit 1
fi
echo ""

# Шаг 4: Добавление файлов
echo -e "${BLUE}4️⃣ Добавление файлов в Git...${NC}"
git add .

# Проверка что .env не добавлен
if git diff --cached --name-only | grep -q "^\.env$"; then
    echo -e "${RED}❌ ОШИБКА: .env будет добавлен в git!${NC}"
    git reset .env
    echo ".env" >> .gitignore
    git add .gitignore
    echo -e "${GREEN}✅ .env исключен${NC}"
fi

echo -e "${GREEN}✅ Файлы добавлены${NC}"
echo ""

# Показать что будет закоммичено
echo -e "${BLUE}Файлы для коммита:${NC}"
git status --short | head -20
FILES_COUNT=$(git status --short | wc -l)
if [ $FILES_COUNT -gt 20 ]; then
    echo "... и еще $(($FILES_COUNT - 20)) файлов"
fi
echo ""

# Шаг 5: Коммит
echo -e "${BLUE}5️⃣ Создание коммита...${NC}"
git commit -m "feat: initial commit - Telegram Broadcast Bot

- Add complete bot functionality with Grammy
- Add web interface for bot management
- Add admin panel with user management
- Add subscription system with pricing tiers
- Add Railway deployment configuration
- Add comprehensive documentation
- Add account management for mass messaging
- Add broadcast functionality
- Add statistics and monitoring" > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Коммит создан${NC}"
else
    echo -e "${RED}❌ Ошибка создания коммита${NC}"
    exit 1
fi
echo ""

# Шаг 6: Добавление remote
echo -e "${BLUE}6️⃣ Добавление GitHub remote...${NC}"
REPO_URL="https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

# Удалить существующий origin если есть
git remote remove origin 2>/dev/null

git remote add origin "$REPO_URL"
echo -e "${GREEN}✅ Remote добавлен: ${REPO_URL}${NC}"
echo ""

# Шаг 7: Переименование ветки
echo -e "${BLUE}7️⃣ Переименование ветки в main...${NC}"
git branch -M main
echo -e "${GREEN}✅ Ветка переименована${NC}"
echo ""

# Шаг 8: Push
echo -e "${BLUE}8️⃣ Отправка кода на GitHub...${NC}"
echo -e "${YELLOW}⚠️  Возможно понадобится ввести GitHub credentials${NC}"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "=============================================="
    echo -e "${GREEN}✅ Успешно загружено на GitHub!${NC}"
    echo "=============================================="
    echo ""
    echo -e "${BLUE}🔗 URL репозитория:${NC}"
    echo "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo -e "${BLUE}📋 Следующие шаги:${NC}"
    echo ""
    echo "1️⃣  Проверьте репозиторий на GitHub:"
    echo "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo "2️⃣  Перейдите к деплою на Railway:"
    echo "   • Откройте: https://railway.app"
    echo "   • New Project → Deploy from GitHub repo"
    echo "   • Выберите: ${GITHUB_USERNAME}/${REPO_NAME}"
    echo "   • Branch: main"
    echo ""
    echo "3️⃣  Добавьте переменные окружения в Railway:"
    echo "   • TELEGRAM_BOT_TOKEN=ваш_токен"
    echo "   • ADMIN_TELEGRAM_ID=ваш_id"
    echo ""
    echo "4️⃣  После деплоя:"
    echo "   • Откройте ваш Railway URL"
    echo "   • Настройте webhook"
    echo "   • Протестируйте бота (/start)"
    echo ""
    echo -e "${BLUE}📚 Документация:${NC}"
    echo "   • Деплой на Railway: RAILWAY_DEPLOY.md"
    echo "   • Чеклист: DEPLOYMENT_CHECKLIST.md"
    echo "   • Переменные окружения: RAILWAY_ENV_TEMPLATE.txt"
    echo ""
else
    echo ""
    echo "=============================================="
    echo -e "${RED}❌ Ошибка при отправке на GitHub${NC}"
    echo "=============================================="
    echo ""
    echo -e "${YELLOW}Возможные причины:${NC}"
    echo "   1. Репозиторий не существует"
    echo "   2. Нет доступа к репозиторию"
    echo "   3. Неправильные credentials"
    echo ""
    echo -e "${YELLOW}Решение:${NC}"
    echo "   1. Проверьте что репозиторий создан:"
    echo "      https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo "   2. Используйте Personal Access Token:"
    echo "      • Создайте: https://github.com/settings/tokens"
    echo "      • При push используйте токен как пароль"
    echo ""
    echo "   3. Или попробуйте вручную:"
    echo "      git push -u origin main"
    echo ""
    exit 1
fi
