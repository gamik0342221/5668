#!/bin/bash

echo "🚂 Railway Deployment Setup Script"
echo "===================================="
echo ""

# Цвета для вывода
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Функция для проверки успеха команды
check_success() {
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ $1${NC}"
    else
        echo -e "${RED}❌ $1 failed${NC}"
        exit 1
    fi
}

# 1. Проверка что мы в git репозитории
echo "1️⃣ Checking git repository..."
if [ -d .git ]; then
    echo -e "${GREEN}✅ Git repository found${NC}"
else
    echo -e "${YELLOW}⚠️  Not a git repository. Initializing...${NC}"
    git init
    check_success "Git initialized"
fi

# 2. Создание новой ветки
echo ""
echo "2️⃣ Creating branch 'telegram-broadcast-bot'..."
CURRENT_BRANCH=$(git branch --show-current)
if [ "$CURRENT_BRANCH" = "telegram-broadcast-bot" ]; then
    echo -e "${YELLOW}⚠️  Already on telegram-broadcast-bot branch${NC}"
else
    git checkout -b telegram-broadcast-bot 2>/dev/null || git checkout telegram-broadcast-bot
    check_success "Branch created/switched"
fi

# 3. Проверка важных файлов
echo ""
echo "3️⃣ Checking required files..."
REQUIRED_FILES=("package.json" "railway.json" "astro.config.mjs" "src" "env.example")
for file in "${REQUIRED_FILES[@]}"; do
    if [ -e "$file" ]; then
        echo -e "${GREEN}✅ $file exists${NC}"
    else
        echo -e "${RED}❌ $file missing${NC}"
        exit 1
    fi
done

# 4. Проверка .gitignore
echo ""
echo "4️⃣ Checking .gitignore..."
if grep -q "node_modules" .gitignore && grep -q ".env" .gitignore; then
    echo -e "${GREEN}✅ .gitignore configured${NC}"
else
    echo -e "${YELLOW}⚠️  .gitignore might need updating${NC}"
fi

# 5. Проверка что .env не добавлен в git
echo ""
echo "5️⃣ Checking .env is not tracked..."
if git ls-files | grep -q "^\.env$"; then
    echo -e "${RED}❌ .env is tracked by git! Remove it:${NC}"
    echo "   git rm --cached .env"
    exit 1
else
    echo -e "${GREEN}✅ .env is not tracked${NC}"
fi

# 6. Тестовая сборка
echo ""
echo "6️⃣ Testing build..."
echo -e "${YELLOW}Running npm run build (this may take a minute)...${NC}"
npm run build > /dev/null 2>&1
check_success "Build test"

# 7. Добавление файлов в git
echo ""
echo "7️⃣ Adding files to git..."
git add .
check_success "Files added"

# 8. Проверка статуса
echo ""
echo "8️⃣ Git status:"
git status --short

# 9. Предложение закоммитить
echo ""
echo "9️⃣ Ready to commit?"
echo ""
read -p "Commit message (or press Enter for default): " commit_msg
if [ -z "$commit_msg" ]; then
    commit_msg="feat: prepare Telegram Broadcast Bot for Railway deployment"
fi

git commit -m "$commit_msg"
check_success "Commit created"

# 10. Финальная информация
echo ""
echo "======================================"
echo -e "${GREEN}✅ Setup Complete!${NC}"
echo "======================================"
echo ""
echo "📋 Next steps:"
echo ""
echo "1. Push to GitHub:"
echo "   ${YELLOW}git push origin telegram-broadcast-bot${NC}"
echo ""
echo "2. Go to Railway (https://railway.app):"
echo "   • Create new project"
echo "   • Deploy from GitHub repo"
echo "   • Select branch: ${YELLOW}telegram-broadcast-bot${NC}"
echo ""
echo "3. Set environment variables in Railway:"
echo "   ${YELLOW}TELEGRAM_BOT_TOKEN${NC}=your_token"
echo "   ${YELLOW}ADMIN_TELEGRAM_ID${NC}=your_id"
echo ""
echo "4. After deployment:"
echo "   • Open your Railway URL"
echo "   • Configure webhook through web interface"
echo "   • Test bot with /start command"
echo ""
echo "📚 Full instructions: ${YELLOW}RAILWAY_DEPLOY.md${NC}"
echo ""
