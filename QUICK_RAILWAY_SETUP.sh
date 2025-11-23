#!/bin/bash

echo "🚀 Быстрая настройка Telegram Broadcast Bot на Railway"
echo "======================================================"
echo ""

# Цвета
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Проверка Railway CLI
if ! command -v railway &> /dev/null; then
    echo -e "${RED}❌ Railway CLI не установлен${NC}"
    echo ""
    echo "Установите Railway CLI:"
    echo -e "${BLUE}npm install -g @railway/cli${NC}"
    echo ""
    echo "Или используйте:"
    echo -e "${BLUE}curl -fsSL https://railway.app/install.sh | sh${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Railway CLI установлен${NC}"
echo ""

# Вход в Railway
echo -e "${BLUE}1️⃣ Вход в Railway...${NC}"
railway login

echo ""
echo -e "${BLUE}2️⃣ Создание проекта...${NC}"
railway init

echo ""
echo -e "${BLUE}3️⃣ Настройка переменных окружения...${NC}"
echo ""

# Запрос токена бота
read -p "Введите TELEGRAM_BOT_TOKEN (от @BotFather): " BOT_TOKEN
railway variables set TELEGRAM_BOT_TOKEN="$BOT_TOKEN"

# Запрос Telegram ID
read -p "Введите ADMIN_TELEGRAM_ID (ваш Telegram ID): " ADMIN_ID
railway variables set ADMIN_TELEGRAM_ID="$ADMIN_ID"

# Генерация или ввод admin token
echo ""
echo "Токен для админ-панели:"
echo "1) Сгенерировать автоматически (рекомендуется)"
echo "2) Ввести свой"
read -p "Выберите (1/2): " ADMIN_TOKEN_CHOICE

if [ "$ADMIN_TOKEN_CHOICE" = "1" ]; then
    # Генерация случайного токена
    ADMIN_TOKEN=$(openssl rand -base64 32 | tr -d "=+/" | cut -c1-32)
    echo -e "${GREEN}Сгенерирован токен: ${ADMIN_TOKEN}${NC}"
    echo -e "${YELLOW}⚠️ СОХРАНИТЕ ЕГО! Он понадобится для входа в админ-панель${NC}"
else
    read -p "Введите ADMIN_TOKEN (минимум 20 символов): " ADMIN_TOKEN
fi

railway variables set ADMIN_TOKEN="$ADMIN_TOKEN"

echo ""
echo -e "${GREEN}✅ Переменные настроены${NC}"
echo ""

# Деплой
echo -e "${BLUE}4️⃣ Запуск деплоя...${NC}"
railway up

echo ""
echo -e "${GREEN}🎉 Деплой запущен!${NC}"
echo ""

# Получение URL
echo -e "${BLUE}5️⃣ Получение URL приложения...${NC}"
sleep 5

# Попытка получить домен
RAILWAY_URL=$(railway domain 2>/dev/null)

if [ -z "$RAILWAY_URL" ]; then
    echo -e "${YELLOW}⚠️ Генерация домена...${NC}"
    railway domain
    sleep 3
    RAILWAY_URL=$(railway domain 2>/dev/null)
fi

echo ""
echo "======================================================"
echo -e "${GREEN}✅ НАСТРОЙКА ЗАВЕРШЕНА!${NC}"
echo "======================================================"
echo ""

if [ -n "$RAILWAY_URL" ]; then
    echo -e "${BLUE}📱 URL приложения:${NC} https://${RAILWAY_URL}"
    echo ""
    echo -e "${YELLOW}СЛЕДУЮЩИЕ ШАГИ:${NC}"
    echo ""
    echo "1️⃣ Настройте Webhook:"
    echo "   Откройте: https://${RAILWAY_URL}"
    echo "   Введите токен бота и нажмите 'Настроить Webhook'"
    echo ""
    echo "2️⃣ Войдите в админ-панель:"
    echo "   Откройте: https://${RAILWAY_URL}/admin"
    echo "   Токен: ${ADMIN_TOKEN}"
    echo ""
    echo "3️⃣ Протестируйте бота:"
    echo "   Отправьте /start боту в Telegram"
else
    echo -e "${YELLOW}⚠️ URL будет доступен через несколько минут${NC}"
    echo ""
    echo "Проверьте статус:"
    echo "  railway status"
    echo ""
    echo "Получите URL:"
    echo "  railway domain"
fi

echo ""
echo "🔧 Полезные команды:"
echo "  railway logs     - Просмотр логов"
echo "  railway status   - Статус деплоя"
echo "  railway open     - Открыть в браузере"
echo ""

echo "📚 Документация:"
echo "  README.md           - Общая информация"
echo "  RAILWAY_DEPLOY.md   - Подробный гид по Railway"
echo "  QUICKSTART.md       - Быстрый старт"
echo ""

# Сохранение информации в файл
cat > .railway-info.txt << EOF
🤖 Telegram Broadcast Bot - Информация о деплое
================================================

Railway URL: https://${RAILWAY_URL}
Админ-панель: https://${RAILWAY_URL}/admin

Токены:
- Bot Token: ${BOT_TOKEN}
- Admin ID: ${ADMIN_ID}
- Admin Token: ${ADMIN_TOKEN}

⚠️ НЕ ДЕЛИТЕСЬ ЭТИМ ФАЙЛОМ!

Дата деплоя: $(date)
EOF

echo -e "${GREEN}✅ Информация сохранена в .railway-info.txt${NC}"
echo -e "${RED}⚠️ НЕ ЗАГРУЖАЙТЕ ЭТОТ ФАЙЛ В GIT!${NC}"
echo ""

# Добавление в .gitignore
if ! grep -q ".railway-info.txt" .gitignore 2>/dev/null; then
    echo ".railway-info.txt" >> .gitignore
    echo -e "${GREEN}✅ .railway-info.txt добавлен в .gitignore${NC}"
fi

echo ""
echo -e "${GREEN}🎉 Готово! Ваш бот запущен!${NC}"
