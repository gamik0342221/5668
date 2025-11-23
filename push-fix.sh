#!/bin/bash

echo "🚀 Отправка исправлений на GitHub..."
echo ""

# Запрос токена
read -sp "Введите ваш GitHub Token (ghp_...): " GITHUB_TOKEN
echo ""
echo ""

if [ -z "$GITHUB_TOKEN" ]; then
    echo "❌ Токен не может быть пустым"
    exit 1
fi

# Получаем текущий remote URL
CURRENT_URL=$(git remote get-url origin)
USERNAME=$(echo $CURRENT_URL | sed -n 's|https://github.com/\([^/]*\)/.*|\1|p')
REPO=$(echo $CURRENT_URL | sed -n 's|https://github.com/[^/]*/\([^.]*\).*|\1|p')

echo "📦 Username: $USERNAME"
echo "📦 Repository: $REPO"
echo ""

# Устанавливаем URL с токеном
git remote set-url origin "https://${GITHUB_TOKEN}@github.com/${USERNAME}/${REPO}.git"

echo "⏳ Отправляем на GitHub..."
echo ""

# Пуш
if git push origin main; then
    echo ""
    echo "=============================="
    echo "✅ УСПЕШНО!"
    echo "=============================="
    echo ""
    echo "🔗 Проверьте: https://github.com/${USERNAME}/${REPO}"
    echo ""
    echo "🚂 Railway автоматически начнет новый деплой!"
    echo "   Откройте Railway и проверьте статус деплоя"
    echo ""
else
    echo ""
    echo "=============================="
    echo "❌ ОШИБКА ПУША"
    echo "=============================="
    echo ""
    echo "Возможные причины:"
    echo "1. Неправильный токен"
    echo "2. Нет прав на запись"
    echo "3. Репозиторий не существует"
    echo ""
fi

# Убираем токен из URL для безопасности
git remote set-url origin "https://github.com/${USERNAME}/${REPO}.git"
echo "🔒 Токен удален из git конфига"
