#!/bin/bash

echo "🔍 Проверка проекта Telegram Broadcast Bot"
echo "==========================================="
echo ""

# Цвета
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Счетчики
PASSED=0
FAILED=0

# Функция проверки
check() {
    if [ $1 -eq 0 ]; then
        echo -e "${GREEN}✅${NC} $2"
        ((PASSED++))
    else
        echo -e "${RED}❌${NC} $2"
        ((FAILED++))
    fi
}

echo "📂 Проверка структуры файлов..."
echo ""

# Проверка основных файлов
[ -f "package.json" ]; check $? "package.json существует"
[ -f "astro.config.mjs" ]; check $? "astro.config.mjs существует"
[ -f "tsconfig.json" ]; check $? "tsconfig.json существует"

echo ""
echo "📖 Проверка документации..."
echo ""

[ -f "README.md" ]; check $? "README.md существует"
[ -f "START_HERE.md" ]; check $? "START_HERE.md существует"
[ -f "ADMIN_PANEL_GUIDE.md" ]; check $? "ADMIN_PANEL_GUIDE.md существует"
[ -f "COMMANDS.md" ]; check $? "COMMANDS.md существует"
[ -f "FEATURES.md" ]; check $? "FEATURES.md существует"

echo ""
echo "🛠️ Проверка скриптов..."
echo ""

[ -f "QUICK_RAILWAY_SETUP.sh" ]; check $? "QUICK_RAILWAY_SETUP.sh существует"
[ -f "diagnose-bot.sh" ]; check $? "diagnose-bot.sh существует"
[ -f "quick-upload.sh" ]; check $? "quick-upload.sh существует"

[ -x "QUICK_RAILWAY_SETUP.sh" ]; check $? "QUICK_RAILWAY_SETUP.sh исполняемый"
[ -x "diagnose-bot.sh" ]; check $? "diagnose-bot.sh исполняемый"
[ -x "quick-upload.sh" ]; check $? "quick-upload.sh исполняемый"

echo ""
echo "🎨 Проверка компонентов..."
echo ""

[ -f "src/components/AdminPanel.tsx" ]; check $? "AdminPanel.tsx существует"
[ -f "src/components/BotManager.tsx" ]; check $? "BotManager.tsx существует"
[ -f "src/components/Instructions.tsx" ]; check $? "Instructions.tsx существует"

echo ""
echo "📄 Проверка страниц..."
echo ""

[ -f "src/pages/index.astro" ]; check $? "index.astro существует"
[ -f "src/pages/admin.astro" ]; check $? "admin.astro существует"

echo ""
echo "🔌 Проверка API..."
echo ""

[ -f "src/pages/api/bot/webhook.ts" ]; check $? "webhook.ts существует"
[ -f "src/pages/api/bot/setup.ts" ]; check $? "setup.ts существует"
[ -f "src/pages/api/admin/auth.ts" ]; check $? "admin auth.ts существует"
[ -f "src/pages/api/admin/stats.ts" ]; check $? "admin stats.ts существует"

echo ""
echo "🤖 Проверка логики бота..."
echo ""

[ -f "src/lib/bot.ts" ]; check $? "bot.ts существует"
[ -f "src/lib/bot-menus.ts" ]; check $? "bot-menus.ts существует"
[ -f "src/lib/bot-conversations.ts" ]; check $? "bot-conversations.ts существует"
[ -f "src/lib/db.ts" ]; check $? "db.ts существует"

echo ""
echo "📦 Проверка зависимостей..."
echo ""

[ -d "node_modules" ]; check $? "node_modules установлен"
[ -f "package-lock.json" ]; check $? "package-lock.json существует"

echo ""
echo "==========================================="
echo -e "${GREEN}✅ Пройдено: $PASSED${NC}"
if [ $FAILED -gt 0 ]; then
    echo -e "${RED}❌ Провалено: $FAILED${NC}"
else
    echo -e "${GREEN}🎉 Все проверки пройдены!${NC}"
fi
echo "==========================================="
echo ""

if [ $FAILED -eq 0 ]; then
    echo "✨ Проект готов к использованию!"
    echo ""
    echo "Следующие шаги:"
    echo "1. ./QUICK_RAILWAY_SETUP.sh - Развернуть на Railway"
    echo "2. Настроить webhook"
    echo "3. Войти в админ-панель (/admin)"
    echo ""
else
    echo "⚠️ Есть проблемы, проверьте файлы выше"
    echo ""
    echo "Попробуйте:"
    echo "  npm install    - Установить зависимости"
    echo "  npm run build  - Собрать проект"
fi
