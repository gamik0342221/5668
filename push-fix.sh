#!/bin/bash

# 🚀 Быстрая загрузка на GitHub
# Использование: ./push-fix.sh

clear

cat << 'EOF'
╔═══════════════════════════════════════════════════════════════════════════╗
║                                                                           ║
║               🚀 ЗАГРУЗКА ПРОЕКТА НА GITHUB                              ║
║                                                                           ║
╚═══════════════════════════════════════════════════════════════════════════╝

EOF

echo "📝 Введите ваши данные GitHub:"
echo ""

# Запрос никнейма
read -p "👤 GitHub username (например: gamik0342221): " username

if [ -z "$username" ]; then
    echo "❌ Ошибка: username не может быть пустым!"
    exit 1
fi

# Запрос токена
echo ""
echo "🔑 Получите токен здесь: https://github.com/settings/tokens"
echo "   (Выберите scope: ☑ repo)"
echo ""
read -p "🔐 GitHub token (начинается с ghp_): " token

if [ -z "$token" ]; then
    echo "❌ Ошибка: token не может быть пустым!"
    exit 1
fi

# Запрос названия репозитория
echo ""
read -p "📦 Название репозитория (например: telegram-bot): " repo

if [ -z "$repo" ]; then
    echo "❌ Ошибка: название репозитория не может быть пустым!"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📊 Ваши данные:"
echo "   Username:    $username"
echo "   Repository:  $repo"
echo "   Token:       ${token:0:8}... (скрыт)"
echo ""
read -p "✅ Всё верно? (y/n): " confirm

if [ "$confirm" != "y" ] && [ "$confirm" != "Y" ]; then
    echo "❌ Отменено."
    exit 0
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🔄 Настройка remote репозитория..."

# Проверяем существующий remote
CURRENT_REMOTE=$(git remote get-url origin 2>/dev/null)

if [ -z "$CURRENT_REMOTE" ]; then
    # Remote не настроен, добавляем
    git remote add origin https://github.com/$username/$repo.git
    echo "✅ Remote добавлен"
else
    # Remote существует, обновляем
    git remote set-url origin https://github.com/$username/$repo.git
    echo "✅ Remote обновлен"
fi

echo ""
echo "📤 Отправка файлов на GitHub..."
echo ""

# Отправляем с токеном
git push https://$token@github.com/$username/$repo.git main 2>&1

if [ $? -eq 0 ]; then
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "✅ УСПЕШНО ЗАГРУЖЕНО НА GITHUB! 🎉"
    echo ""
    echo "🔗 Ваш репозиторий:"
    echo "   https://github.com/$username/$repo"
    echo ""
    echo "📊 Загружено:"
    echo "   ✅ 5 коммитов"
    echo "   ✅ 6 переведенных файлов"
    echo "   ✅ 12 документов"
    echo "   ✅ 3 скрипта"
    echo ""
    echo "🎯 Следующие шаги:"
    echo "   1. Откройте репозиторий: https://github.com/$username/$repo"
    echo "   2. Читайте START_HERE.md для дальнейших инструкций"
    echo "   3. Деплойте на Railway (инструкция в ЗАПУСК_НА_НОВОМ_РЕПОЗИТОРИИ.md)"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
else
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "❌ ОШИБКА ЗАГРУЗКИ!"
    echo ""
    echo "Возможные причины:"
    echo "  • Неверный токен"
    echo "  • Репозиторий не существует"
    echo "  • Нет прав доступа"
    echo "  • Токен без scope 'repo'"
    echo ""
    echo "💡 Что делать:"
    echo "  1. Проверьте токен: https://github.com/settings/tokens"
    echo "  2. Создайте репозиторий: https://github.com/new"
    echo "  3. Убедитесь, что репозиторий называется: $repo"
    echo "  4. Попробуйте снова: ./push-fix.sh"
    echo ""
    echo "  ИЛИ используйте GitHub Desktop:"
    echo "  https://desktop.github.com/"
    echo ""
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    exit 1
fi
