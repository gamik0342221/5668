#!/bin/bash

echo "🚀 Быстрая загрузка на GitHub"
echo "=============================="
echo ""

# Цвета
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Проверка git
if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git не установлен${NC}"
    echo "Установите git: https://git-scm.com/downloads"
    exit 1
fi

echo -e "${GREEN}✅ Git установлен${NC}"
echo ""

# Удаление старого .git если есть
if [ -d ".git" ]; then
    echo -e "${YELLOW}⚠️  Найдена старая директория .git${NC}"
    read -p "Удалить и создать новый репозиторий? (y/n): " REMOVE_GIT
    if [ "$REMOVE_GIT" = "y" ]; then
        rm -rf .git
        echo -e "${GREEN}✅ Старый .git удален${NC}"
    fi
    echo ""
fi

# Инициализация git
if [ ! -d ".git" ]; then
    echo -e "${BLUE}📦 Инициализация Git...${NC}"
    git init
    git branch -M main
    echo -e "${GREEN}✅ Git инициализирован${NC}"
    echo ""
fi

# Проверка .gitignore
if [ ! -f ".gitignore" ]; then
    echo -e "${YELLOW}⚠️  .gitignore не найден, создаю...${NC}"
    cat > .gitignore << 'EOF'
# Dependencies
node_modules/
package-lock.json

# Build output
dist/
.astro/

# Environment
.env
.env.local
.env.production
.railway-info.txt

# IDE
.vscode/
.idea/
*.swp
*.swo
*~

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
EOF
    echo -e "${GREEN}✅ .gitignore создан${NC}"
    echo ""
fi

# Запрос данных GitHub
echo -e "${BLUE}📝 Введите данные GitHub:${NC}"
echo ""
read -p "Ваш GitHub username: " GITHUB_USER
read -p "Название репозитория (например: telegram-bot): " REPO_NAME

# Проверка что не пусто
if [ -z "$GITHUB_USER" ] || [ -z "$REPO_NAME" ]; then
    echo -e "${RED}❌ Username и название репозитория обязательны!${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}🔐 GitHub токен (для доступа):${NC}"
echo ""
echo "Создайте Personal Access Token:"
echo "1. Откройте: https://github.com/settings/tokens/new"
echo "2. Выберите: repo (full control)"
echo "3. Скопируйте токен"
echo ""
read -s -p "Введите токен (не отобразится): " GITHUB_TOKEN
echo ""

if [ -z "$GITHUB_TOKEN" ]; then
    echo -e "${YELLOW}⚠️  Токен не введен, будет использована стандартная аутентификация${NC}"
    REPO_URL="https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
else
    REPO_URL="https://${GITHUB_TOKEN}@github.com/${GITHUB_USER}/${REPO_NAME}.git"
fi

echo ""
echo -e "${BLUE}📋 Сводка:${NC}"
echo "  Username: ${GITHUB_USER}"
echo "  Репозиторий: ${REPO_NAME}"
echo "  URL: https://github.com/${GITHUB_USER}/${REPO_NAME}"
echo ""
read -p "Всё верно? (y/n): " CONFIRM

if [ "$CONFIRM" != "y" ]; then
    echo "Отменено"
    exit 0
fi

echo ""
echo -e "${BLUE}📦 Добавление файлов...${NC}"

# Добавляем все файлы
git add .

# Статус
echo ""
git status --short

echo ""
read -p "Сообщение коммита (Enter для default): " COMMIT_MSG

if [ -z "$COMMIT_MSG" ]; then
    COMMIT_MSG="🤖 Telegram Broadcast Bot v2.0 - Initial commit with admin panel"
fi

echo ""
echo -e "${BLUE}💾 Создание коммита...${NC}"
git commit -m "$COMMIT_MSG"

# Проверка существования репозитория
echo ""
echo -e "${BLUE}🔍 Проверка репозитория на GitHub...${NC}"

REPO_CHECK=$(curl -s -o /dev/null -w "%{http_code}" "https://api.github.com/repos/${GITHUB_USER}/${REPO_NAME}")

if [ "$REPO_CHECK" = "404" ]; then
    echo -e "${YELLOW}⚠️  Репозиторий не существует${NC}"
    echo ""
    echo "Создайте репозиторий:"
    echo "1. Откройте: https://github.com/new"
    echo "2. Название: ${REPO_NAME}"
    echo "3. Описание: Telegram Broadcast Bot with Admin Panel"
    echo "4. Public/Private: на ваш выбор"
    echo "5. НЕ создавайте README, .gitignore, license"
    echo ""
    read -p "Репозиторий создан? Нажмите Enter для продолжения..."
fi

echo ""
echo -e "${BLUE}🔗 Добавление remote...${NC}"

# Удаляем старый origin если есть
git remote remove origin 2>/dev/null

# Добавляем новый
git remote add origin "$REPO_URL"

echo -e "${GREEN}✅ Remote добавлен${NC}"

echo ""
echo -e "${BLUE}🚀 Загрузка на GitHub...${NC}"
echo ""

# Push
if git push -u origin main; then
    echo ""
    echo "==========================================="
    echo -e "${GREEN}🎉 УСПЕШНО ЗАГРУЖЕНО НА GITHUB!${NC}"
    echo "==========================================="
    echo ""
    echo "🔗 Ваш репозиторий:"
    echo "   https://github.com/${GITHUB_USER}/${REPO_NAME}"
    echo ""
    echo "📝 Следующие шаги:"
    echo ""
    echo "1. Откройте репозиторий в браузере"
    echo "2. Проверьте что все файлы загружены"
    echo "3. Добавьте описание (Edit → About)"
    echo "4. Добавьте топики: telegram, bot, broadcast"
    echo ""
    echo "🎯 Для деплоя на Railway:"
    echo "   ./QUICK_RAILWAY_SETUP.sh"
    echo ""
else
    echo ""
    echo -e "${RED}❌ Ошибка при загрузке${NC}"
    echo ""
    echo "Возможные причины:"
    echo "1. Неверный токен"
    echo "2. Репозиторий не создан"
    echo "3. Нет прав доступа"
    echo ""
    echo "Попробуйте:"
    echo "1. Проверьте токен"
    echo "2. Создайте репозиторий на GitHub"
    echo "3. Запустите скрипт снова"
    exit 1
fi

# Очистка токена из remote (безопасность)
if [ -n "$GITHUB_TOKEN" ]; then
    git remote set-url origin "https://github.com/${GITHUB_USER}/${REPO_NAME}.git"
    echo -e "${GREEN}✅ Токен удален из конфигурации (безопасность)${NC}"
fi

echo ""
echo "🎊 Готово!"
