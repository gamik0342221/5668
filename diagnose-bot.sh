#!/bin/bash

echo "🔍 Диагностика Telegram бота"
echo "=============================="
echo ""

# Цвета
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

# Запрос данных
echo -e "${BLUE}Введите данные:${NC}"
echo ""
read -p "Bot Token (от BotFather): " BOT_TOKEN
read -p "Railway URL (например: https://your-app.railway.app): " RAILWAY_URL

# Убираем слэш в конце если есть
RAILWAY_URL=${RAILWAY_URL%/}

echo ""
echo "=============================="
echo -e "${BLUE}1️⃣ Проверка токена бота...${NC}"
echo ""

# Проверка токена
TOKEN_CHECK=$(curl -s "https://api.telegram.org/bot${BOT_TOKEN}/getMe")
if echo "$TOKEN_CHECK" | grep -q '"ok":true'; then
    BOT_USERNAME=$(echo "$TOKEN_CHECK" | grep -o '"username":"[^"]*"' | cut -d'"' -f4)
    BOT_NAME=$(echo "$TOKEN_CHECK" | grep -o '"first_name":"[^"]*"' | cut -d'"' -f4)
    echo -e "${GREEN}✅ Токен валидный!${NC}"
    echo -e "   Бот: ${GREEN}@${BOT_USERNAME}${NC} (${BOT_NAME})"
else
    echo -e "${RED}❌ Токен невалидный!${NC}"
    echo "   Получите новый токен от @BotFather"
    exit 1
fi

echo ""
echo "=============================="
echo -e "${BLUE}2️⃣ Проверка Railway приложения...${NC}"
echo ""

# Проверка что приложение доступно
RAILWAY_CHECK=$(curl -s -o /dev/null -w "%{http_code}" "$RAILWAY_URL")
if [ "$RAILWAY_CHECK" = "200" ]; then
    echo -e "${GREEN}✅ Railway приложение доступно!${NC}"
    echo "   URL: ${RAILWAY_URL}"
elif [ "$RAILWAY_CHECK" = "502" ] || [ "$RAILWAY_CHECK" = "503" ]; then
    echo -e "${RED}❌ Railway приложение не запущено!${NC}"
    echo "   HTTP код: ${RAILWAY_CHECK}"
    echo ""
    echo -e "${YELLOW}Что проверить:${NC}"
    echo "   1. Railway → Deployments → статус должен быть Active"
    echo "   2. Railway → Variables → проверьте переменные"
    echo "   3. Railway → View Logs → проверьте ошибки"
    exit 1
else
    echo -e "${YELLOW}⚠️  Неожиданный ответ: ${RAILWAY_CHECK}${NC}"
fi

echo ""
echo "=============================="
echo -e "${BLUE}3️⃣ Проверка текущего webhook...${NC}"
echo ""

# Проверка webhook
WEBHOOK_INFO=$(curl -s "https://api.telegram.org/bot${BOT_TOKEN}/getWebhookInfo")
CURRENT_WEBHOOK=$(echo "$WEBHOOK_INFO" | grep -o '"url":"[^"]*"' | cut -d'"' -f4)

if [ -n "$CURRENT_WEBHOOK" ]; then
    echo -e "${BLUE}Текущий webhook:${NC} ${CURRENT_WEBHOOK}"
    
    EXPECTED_WEBHOOK="${RAILWAY_URL}/api/bot/webhook"
    if [ "$CURRENT_WEBHOOK" = "$EXPECTED_WEBHOOK" ]; then
        echo -e "${GREEN}✅ Webhook настроен правильно!${NC}"
    else
        echo -e "${YELLOW}⚠️  Webhook указывает на другой URL${NC}"
        echo -e "   Ожидается: ${GREEN}${EXPECTED_WEBHOOK}${NC}"
        echo -e "   Текущий:   ${RED}${CURRENT_WEBHOOK}${NC}"
    fi
else
    echo -e "${RED}❌ Webhook не настроен!${NC}"
fi

PENDING=$(echo "$WEBHOOK_INFO" | grep -o '"pending_update_count":[0-9]*' | cut -d':' -f2)
if [ -n "$PENDING" ] && [ "$PENDING" -gt 0 ]; then
    echo -e "${YELLOW}⚠️  Ожидает обработки: ${PENDING} сообщений${NC}"
fi

echo ""
echo "=============================="
echo -e "${BLUE}4️⃣ Настройка webhook...${NC}"
echo ""

read -p "Настроить webhook сейчас? (y/n): " SETUP_WEBHOOK

if [ "$SETUP_WEBHOOK" = "y" ]; then
    WEBHOOK_URL="${RAILWAY_URL}/api/bot/webhook"
    echo -e "⏳ Устанавливаем webhook: ${WEBHOOK_URL}"
    
    RESULT=$(curl -s "https://api.telegram.org/bot${BOT_TOKEN}/setWebhook?url=${WEBHOOK_URL}")
    
    if echo "$RESULT" | grep -q '"ok":true'; then
        echo -e "${GREEN}✅ Webhook успешно настроен!${NC}"
    else
        echo -e "${RED}❌ Ошибка настройки webhook${NC}"
        echo "$RESULT"
        exit 1
    fi
fi

echo ""
echo "=============================="
echo -e "${BLUE}5️⃣ Тестирование бота...${NC}"
echo ""

echo "Отправьте боту /start и проверьте ответ"
echo ""
echo -e "🤖 Ваш бот: ${GREEN}https://t.me/${BOT_USERNAME}${NC}"
echo ""
echo "Если бот не отвечает, проверьте:"
echo "  1. Railway → View Logs (смотрите ошибки)"
echo "  2. Переменные окружения установлены"
echo "  3. Деплой завершен (статус: Active)"
echo ""

# Проверка переменных через API (если доступен endpoint)
echo "=============================="
echo -e "${BLUE}6️⃣ Дополнительная информация...${NC}"
echo ""

echo -e "${YELLOW}Проверьте в Railway:${NC}"
echo ""
echo "📋 Variables должны содержать:"
echo "   • TELEGRAM_BOT_TOKEN=${BOT_TOKEN:0:20}..."
echo "   • ADMIN_TELEGRAM_ID=ваш_telegram_id"
echo ""
echo "📊 Logs должны показывать:"
echo "   • \"Server listening on port...\""
echo "   • \"Bot started successfully\""
echo ""
echo "🔗 Полезные ссылки:"
echo "   • Ваш бот: https://t.me/${BOT_USERNAME}"
echo "   • Railway: https://railway.app"
echo "   • Webhook API: https://api.telegram.org/bot${BOT_TOKEN:0:20}.../setWebhook"
echo ""

echo "=============================="
echo -e "${GREEN}🎉 Диагностика завершена!${NC}"
echo "=============================="
