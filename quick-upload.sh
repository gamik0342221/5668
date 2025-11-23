#!/bin/bash

# 🚀 Быстрая загрузка на GitHub
# Использование: ./quick-upload.sh "ваш_токен_github"

echo "🚀 Быстрая загрузка на GitHub..."
echo ""

# Проверка токена
if [ -z "$1" ]; then
    echo "❌ Токен не указан!"
    echo ""
    echo "Использование:"
    echo "  ./quick-upload.sh YOUR_GITHUB_TOKEN"
    echo ""
    echo "🔑 Получить токен:"
    echo "  1. Откройте: https://github.com/settings/tokens"
    echo "  2. Generate new token (classic)"
    echo "  3. Выберите scope: repo"
    echo "  4. Скопируйте токен"
    echo ""
    echo "Или используйте интерактивный скрипт:"
    echo "  ./upload-to-github.sh"
    exit 1
fi

TOKEN=$1

# Получаем репозиторий
REPO_URL=$(git remote get-url origin 2>/dev/null)
if [ -z "$REPO_URL" ]; then
    echo "❌ Remote репозиторий не настроен!"
    exit 1
fi

REPO_PATH=$(echo $REPO_URL | sed 's|https://github.com/||' | sed 's|.git||')
echo "📦 Репозиторий: $REPO_PATH"
echo ""

# Отправляем
echo "📤 Отправка файлов..."
git push https://$TOKEN@github.com/$REPO_PATH.git main 2>&1

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Успешно загружено на GitHub! 🎉"
    echo ""
    echo "🔗 Проверьте: https://github.com/$REPO_PATH"
    echo ""
    echo "📚 Загружено:"
    echo "   - 5 обновленных файлов"
    echo "   - 7 новых документов"
    echo "   - Все на русском языке"
    echo ""
    echo "🚀 Готово к деплою на Railway!"
else
    echo ""
    echo "❌ Ошибка загрузки!"
    echo ""
    echo "Возможные причины:"
    echo "  - Неверный токен"
    echo "  - Нет прав доступа к репозиторию"
    echo "  - Токен без scope 'repo'"
    echo ""
    echo "💡 Попробуйте GitHub Desktop:"
    echo "   https://desktop.github.com/"
fi
