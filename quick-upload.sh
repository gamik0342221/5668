#!/bin/bash

# ========================================
# Быстрая загрузка на GitHub
# Простой скрипт с вводом username и токена
# ========================================

clear
echo ""
echo "🚀 Быстрая загрузка на GitHub"
echo "=============================="
echo ""

# Цвета
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

# Проверка что мы в проекте
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Ошибка: package.json не найден!${NC}"
    echo "   Убедитесь что вы в папке проекта"
    exit 1
fi

echo -e "${BLUE}📝 Введите данные GitHub:${NC}"
echo ""

# Запрос username
read -p "GitHub Username: " GITHUB_USERNAME
if [ -z "$GITHUB_USERNAME" ]; then
    echo -e "${RED}❌ Username не может быть пустым${NC}"
    exit 1
fi

# Запрос названия репозитория
read -p "Название репозитория (например: telegram-bot): " REPO_NAME
if [ -z "$REPO_NAME" ]; then
    echo -e "${RED}❌ Название репозитория не может быть пустым${NC}"
    exit 1
fi

# Запрос токена
echo ""
echo -e "${YELLOW}🔑 Personal Access Token (PAT):${NC}"
echo "   Если нет токена, создайте здесь:"
echo "   https://github.com/settings/tokens/new"
echo "   (Включите scope: repo)"
echo ""
read -sp "GitHub Token (ghp_...): " GITHUB_TOKEN
echo ""

if [ -z "$GITHUB_TOKEN" ]; then
    echo -e "${RED}❌ Токен не может быть пустым${NC}"
    exit 1
fi

# Проверка формата токена
if [[ ! "$GITHUB_TOKEN" =~ ^(ghp_|github_pat_) ]]; then
    echo -e "${YELLOW}⚠️  Предупреждение: токен не похож на GitHub PAT${NC}"
    read -p "Продолжить? (y/n): " confirm
    if [ "$confirm" != "y" ]; then
        exit 0
    fi
fi

echo ""
echo "=============================="
echo -e "${GREEN}✓${NC} Username: ${GITHUB_USERNAME}"
echo -e "${GREEN}✓${NC} Репозиторий: ${REPO_NAME}"
echo -e "${GREEN}✓${NC} Токен: ${GITHUB_TOKEN:0:10}..."
echo "=============================="
echo ""

# Подтверждение
echo -e "${YELLOW}⚠️  ВАЖНО: Создайте репозиторий на GitHub ПЕРЕД продолжением:${NC}"
echo ""
echo "   1. Откройте: ${BLUE}https://github.com/new${NC}"
echo "   2. Repository name: ${YELLOW}${REPO_NAME}${NC}"
echo "   3. Выберите: ${YELLOW}Private${NC}"
echo "   4. ${RED}НЕ добавляйте${NC} README, .gitignore, license"
echo "   5. Нажмите: ${GREEN}Create repository${NC}"
echo ""
read -p "Репозиторий создан? (y/n): " repo_ready

if [ "$repo_ready" != "y" ]; then
    echo ""
    echo "Создайте репозиторий и запустите скрипт снова"
    exit 0
fi

echo ""
echo "=============================="
echo "🚀 Начинаем загрузку..."
echo "=============================="
echo ""

# Шаг 1: Git init или очистка
echo -e "${BLUE}1️⃣ Подготовка Git...${NC}"
if [ -d ".git" ]; then
    echo -e "${YELLOW}⚠️  Git уже инициализирован${NC}"
    echo -e "${YELLOW}   Удаляем старый .git и создаем новый...${NC}"
    rm -rf .git
    git init > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Git переинициализирован${NC}"
    else
        echo -e "${RED}❌ Ошибка инициализации Git${NC}"
        exit 1
    fi
else
    git init > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Git инициализирован${NC}"
    else
        echo -e "${RED}❌ Ошибка инициализации Git${NC}"
        exit 1
    fi
fi
echo ""

# Шаг 2: Проверка .env
echo -e "${BLUE}2️⃣ Проверка безопасности...${NC}"
if [ -f ".env" ]; then
    if ! grep -q "^\.env$" .gitignore 2>/dev/null; then
        echo ".env" >> .gitignore
        echo -e "${GREEN}✅ .env добавлен в .gitignore${NC}"
    else
        echo -e "${GREEN}✅ .env защищен${NC}"
    fi
else
    echo -e "${GREEN}✅ .env файла нет${NC}"
fi

# Дополнительная проверка важных исключений
echo "node_modules/" >> .gitignore 2>/dev/null
echo "dist/" >> .gitignore 2>/dev/null
echo ".astro/" >> .gitignore 2>/dev/null
echo -e "${GREEN}✅ .gitignore обновлен${NC}"
echo ""

# Шаг 3: Git add
echo -e "${BLUE}3️⃣ Добавление файлов...${NC}"
git add . > /dev/null 2>&1

# Проверка что .env не добавлен
if git diff --cached --name-only 2>/dev/null | grep -q "^\.env$"; then
    echo -e "${RED}❌ СТОП! .env будет добавлен в git!${NC}"
    git reset .env > /dev/null 2>&1
    echo ".env" >> .gitignore
    git add .gitignore > /dev/null 2>&1
fi

FILES_COUNT=$(git diff --cached --name-only 2>/dev/null | wc -l | tr -d ' ')
echo -e "${GREEN}✅ Добавлено файлов: ${FILES_COUNT}${NC}"
echo ""

# Шаг 4: Git commit
echo -e "${BLUE}4️⃣ Создание коммита...${NC}"

# Настройка git если не настроен
git config user.email "bot@example.com" 2>/dev/null
git config user.name "Deploy Bot" 2>/dev/null

git commit -m "feat: initial commit - Telegram Broadcast Bot

- Complete bot functionality with Grammy
- Web interface for management
- Admin panel with user control
- Subscription system with 3 tiers
- Railway deployment configuration
- Comprehensive documentation
- Account management system
- Broadcast functionality
- Statistics and monitoring" > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Коммит создан${NC}"
else
    # Если коммит не удался, проверяем причину
    if [ $FILES_COUNT -eq 0 ]; then
        echo -e "${RED}❌ Нет файлов для коммита${NC}"
        exit 1
    else
        echo -e "${RED}❌ Ошибка создания коммита${NC}"
        echo -e "${YELLOW}Попытка с принудительным добавлением...${NC}"
        git add -A > /dev/null 2>&1
        git commit -m "feat: initial commit" > /dev/null 2>&1
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✅ Коммит создан (повторная попытка)${NC}"
        else
            echo -e "${RED}❌ Не удалось создать коммит${NC}"
            exit 1
        fi
    fi
fi
echo ""

# Шаг 5: Git remote
echo -e "${BLUE}5️⃣ Настройка remote...${NC}"
REPO_URL="https://${GITHUB_TOKEN}@github.com/${GITHUB_USERNAME}/${REPO_NAME}.git"

# Удалить все существующие remotes
git remote | xargs -I {} git remote remove {} > /dev/null 2>&1

git remote add origin "$REPO_URL" > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Remote добавлен${NC}"
else
    echo -e "${RED}❌ Ошибка добавления remote${NC}"
    exit 1
fi
echo ""

# Шаг 6: Переименование ветки
echo -e "${BLUE}6️⃣ Переименование ветки...${NC}"
git branch -M main > /dev/null 2>&1
echo -e "${GREEN}✅ Ветка: main${NC}"
echo ""

# Шаг 7: Git push
echo -e "${BLUE}7️⃣ Отправка на GitHub...${NC}"
echo -e "${YELLOW}⏳ Загружаем... (может занять 10-30 секунд)${NC}"
echo ""

# Пуш с подробным выводом
git push -u origin main 2>&1 | while IFS= read -r line; do
    if [[ "$line" =~ "Writing objects" ]] || [[ "$line" =~ "Enumerating objects" ]] || [[ "$line" =~ "Counting objects" ]]; then
        echo -e "${GREEN}   $line${NC}"
    elif [[ "$line" =~ "error" ]] || [[ "$line" =~ "fatal" ]]; then
        echo -e "${RED}   $line${NC}"
    fi
done

if [ ${PIPESTATUS[0]} -eq 0 ]; then
    echo ""
    echo "=============================="
    echo -e "${GREEN}🎉 УСПЕШНО ЗАГРУЖЕНО!${NC}"
    echo "=============================="
    echo ""
    echo -e "${BLUE}🔗 Ваш репозиторий:${NC}"
    echo "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo -e "${BLUE}📋 Следующие шаги:${NC}"
    echo ""
    echo "1️⃣  ${YELLOW}Проверьте репозиторий:${NC}"
    echo "   https://github.com/${GITHUB_USERNAME}/${REPO_NAME}"
    echo ""
    echo "2️⃣  ${YELLOW}Деплой на Railway:${NC}"
    echo "   • Откройте: https://railway.app"
    echo "   • New Project → Deploy from GitHub"
    echo "   • Выберите: ${GITHUB_USERNAME}/${REPO_NAME}"
    echo "   • Branch: main"
    echo ""
    echo "3️⃣  ${YELLOW}Добавьте переменные в Railway:${NC}"
    echo "   • TELEGRAM_BOT_TOKEN=ваш_токен"
    echo "   • ADMIN_TELEGRAM_ID=ваш_id"
    echo ""
    echo "4️⃣  ${YELLOW}После деплоя:${NC}"
    echo "   • Откройте ваш Railway URL"
    echo "   • Настройте webhook через веб-интерфейс"
    echo "   • Протестируйте бота (/start)"
    echo ""
    echo -e "${BLUE}📚 Документация:${NC}"
    echo "   • RAILWAY_DEPLOY.md - полная инструкция"
    echo "   • DEPLOYMENT_CHECKLIST.md - чеклист"
    echo "   • README.md - общая информация"
    echo ""
    
    # Удаление токена из конфига git для безопасности
    git remote set-url origin "https://github.com/${GITHUB_USERNAME}/${REPO_NAME}.git" > /dev/null 2>&1
    echo -e "${GREEN}🔒 Токен удален из git конфига (безопасность)${NC}"
    echo ""
    
else
    echo ""
    echo "=============================="
    echo -e "${RED}❌ ОШИБКА ЗАГРУЗКИ${NC}"
    echo "=============================="
    echo ""
    echo -e "${YELLOW}Возможные причины:${NC}"
    echo ""
    echo "1. ${RED}Репозиторий не существует${NC}"
    echo "   → Создайте: https://github.com/new"
    echo "   → Имя должно быть: ${YELLOW}${REPO_NAME}${NC}"
    echo ""
    echo "2. ${RED}Неправильный токен${NC}"
    echo "   → Проверьте токен"
    echo "   → Создайте новый: https://github.com/settings/tokens/new"
    echo "   → Включите scope: ${YELLOW}repo${NC}"
    echo ""
    echo "3. ${RED}Нет прав доступа${NC}"
    echo "   → Проверьте что токен активен"
    echo "   → Проверьте username: ${YELLOW}${GITHUB_USERNAME}${NC}"
    echo ""
    echo "4. ${RED}Репозиторий не пустой${NC}"
    echo "   → Создайте новый пустой репозиторий"
    echo "   → БЕЗ README, .gitignore, license"
    echo ""
    echo -e "${BLUE}💡 Попробуйте еще раз:${NC}"
    echo "   ./quick-upload.sh"
    echo ""
    
    # Очистка для повторной попытки
    git remote remove origin > /dev/null 2>&1
    
    exit 1
fi
