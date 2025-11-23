#!/bin/bash

# 🚀 Скрипт загрузки на GitHub
# Использование: ./upload-to-github.sh

echo "🚀 Загрузка проекта на GitHub..."
echo ""

# Проверка статуса
echo "📊 Статус Git:"
git status --short
echo ""

# Проверка remote
echo "🔗 Проверка remote репозитория..."
REMOTE_URL=$(git remote get-url origin 2>/dev/null)

if [ -z "$REMOTE_URL" ]; then
    echo "❌ Remote репозиторий не настроен!"
    echo ""
    echo "Настройте remote командой:"
    echo "git remote add origin https://github.com/ваш-username/репозиторий.git"
    exit 1
fi

echo "✅ Remote: $REMOTE_URL"
echo ""

# Предложение способов загрузки
echo "📤 Выберите способ загрузки:"
echo ""
echo "1️⃣  GitHub Desktop (Рекомендуется - самый простой)"
echo "   Скачайте: https://desktop.github.com/"
echo "   Затем: File → Add Local Repository → Push"
echo ""
echo "2️⃣  SSH (Если настроен SSH ключ)"
echo "   Команда: git push origin main"
echo ""
echo "3️⃣  Personal Access Token"
echo "   Получите токен: https://github.com/settings/tokens"
echo "   Команда: git push https://TOKEN@github.com/user/repo.git main"
echo ""

read -p "Введите номер (1-3) или 'q' для выхода: " choice

case $choice in
    1)
        echo ""
        echo "✅ Отличный выбор!"
        echo ""
        echo "📥 1. Скачайте GitHub Desktop: https://desktop.github.com/"
        echo "🔑 2. Войдите в свой аккаунт GitHub"
        echo "📂 3. File → Add Local Repository"
        echo "📍 4. Выберите папку: $(pwd)"
        echo "🚀 5. Нажмите 'Push origin' или 'Publish repository'"
        echo ""
        ;;
    2)
        echo ""
        echo "🔑 Пробуем SSH..."
        echo ""
        
        # Попытка изменить URL на SSH
        HTTPS_URL=$(git remote get-url origin)
        if [[ $HTTPS_URL == https://github.com/* ]]; then
            SSH_URL=$(echo $HTTPS_URL | sed 's|https://github.com/|git@github.com:|')
            echo "🔄 Меняем URL на SSH: $SSH_URL"
            git remote set-url origin "$SSH_URL"
        fi
        
        echo "🚀 Отправляем на GitHub..."
        git push origin main
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Успешно загружено на GitHub!"
            echo "🔗 Проверьте: $HTTPS_URL"
        else
            echo ""
            echo "❌ Ошибка! Возможные причины:"
            echo "   - SSH ключ не настроен"
            echo "   - Нет доступа к репозиторию"
            echo ""
            echo "💡 Попробуйте способ 1 (GitHub Desktop) - это проще!"
        fi
        ;;
    3)
        echo ""
        echo "🔑 Использование Personal Access Token"
        echo ""
        echo "1️⃣  Получите токен здесь: https://github.com/settings/tokens"
        echo "    - Нажмите 'Generate new token (classic)'"
        echo "    - Выберите scope: repo (full control)"
        echo "    - Скопируйте токен"
        echo ""
        read -p "2️⃣  Вставьте ваш токен (или 'q' для отмены): " token
        
        if [ "$token" = "q" ]; then
            echo "Отменено."
            exit 0
        fi
        
        if [ -z "$token" ]; then
            echo "❌ Токен не введен!"
            exit 1
        fi
        
        # Получаем URL без протокола
        REPO_PATH=$(echo $REMOTE_URL | sed 's|https://github.com/||')
        
        echo ""
        echo "🚀 Отправляем на GitHub..."
        git push https://$token@github.com/$REPO_PATH main
        
        if [ $? -eq 0 ]; then
            echo ""
            echo "✅ Успешно загружено на GitHub!"
            echo "🔗 Проверьте: $REMOTE_URL"
        else
            echo ""
            echo "❌ Ошибка! Проверьте:"
            echo "   - Правильность токена"
            echo "   - Доступ к репозиторию"
            echo "   - Наличие прав 'repo'"
        fi
        ;;
    q|Q)
        echo "Выход."
        exit 0
        ;;
    *)
        echo "❌ Неверный выбор!"
        exit 1
        ;;
esac

echo ""
echo "📚 Подробная инструкция: GITHUB_UPLOAD_GUIDE.md"
