#!/bin/bash

echo "🔍 Проверка перед загрузкой на GitHub"
echo "======================================"
echo ""

# Цвета
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

ERRORS=0
WARNINGS=0

# Проверка .gitignore
echo "📋 Проверка .gitignore..."
if [ -f ".gitignore" ]; then
    echo -e "${GREEN}✅ .gitignore существует${NC}"
    
    # Проверка важных записей
    if grep -q "node_modules" .gitignore; then
        echo -e "${GREEN}  ✓ node_modules/ игнорируется${NC}"
    else
        echo -e "${RED}  ✗ node_modules/ НЕ в .gitignore!${NC}"
        ERRORS=$((ERRORS + 1))
    fi
    
    if grep -q "\.env" .gitignore; then
        echo -e "${GREEN}  ✓ .env файлы игнорируются${NC}"
    else
        echo -e "${RED}  ✗ .env НЕ в .gitignore!${NC}"
        ERRORS=$((ERRORS + 1))
    fi
    
    if grep -q "dist" .gitignore; then
        echo -e "${GREEN}  ✓ dist/ игнорируется${NC}"
    else
        echo -e "${YELLOW}  ⚠ dist/ не в .gitignore${NC}"
        WARNINGS=$((WARNINGS + 1))
    fi
else
    echo -e "${RED}✗ .gitignore НЕ НАЙДЕН!${NC}"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Проверка на наличие .env файлов
echo "🔐 Проверка на утечку секретов..."
ENV_FILES=$(find . -maxdepth 2 -name ".env*" -not -path "./node_modules/*" 2>/dev/null)
if [ -n "$ENV_FILES" ]; then
    echo -e "${YELLOW}⚠️  Найдены .env файлы:${NC}"
    echo "$ENV_FILES"
    echo -e "${YELLOW}⚠️  Убедитесь что они в .gitignore!${NC}"
    WARNINGS=$((WARNINGS + 1))
else
    echo -e "${GREEN}✅ .env файлы не найдены в корне${NC}"
fi
echo ""

# Проверка README
echo "📝 Проверка документации..."
if [ -f "README.md" ]; then
    echo -e "${GREEN}✅ README.md существует${NC}"
    SIZE=$(wc -c < README.md)
    if [ $SIZE -gt 1000 ]; then
        echo -e "${GREEN}  ✓ README.md достаточно подробный ($SIZE bytes)${NC}"
    else
        echo -e "${YELLOW}  ⚠ README.md короткий ($SIZE bytes)${NC}"
        WARNINGS=$((WARNINGS + 1))
    fi
else
    echo -e "${RED}✗ README.md НЕ НАЙДЕН!${NC}"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Проверка размера репозитория
echo "📦 Проверка размера проекта..."
if [ -d "node_modules" ]; then
    NM_SIZE=$(du -sh node_modules 2>/dev/null | cut -f1)
    echo -e "${YELLOW}⚠️  node_modules/ существует (${NM_SIZE})${NC}"
    echo -e "${YELLOW}  Будет проигнорирован при загрузке${NC}"
    WARNINGS=$((WARNINGS + 1))
fi

PROJECT_SIZE=$(du -sh --exclude=node_modules --exclude=dist . 2>/dev/null | cut -f1)
echo -e "${GREEN}  Размер проекта: ${PROJECT_SIZE}${NC}"
echo ""

# Проверка package.json
echo "📦 Проверка package.json..."
if [ -f "package.json" ]; then
    echo -e "${GREEN}✅ package.json существует${NC}"
    
    if grep -q "\"name\":" package.json; then
        NAME=$(grep "\"name\":" package.json | head -1 | cut -d'"' -f4)
        echo -e "${GREEN}  ✓ Название: ${NAME}${NC}"
    fi
    
    if grep -q "\"version\":" package.json; then
        VERSION=$(grep "\"version\":" package.json | head -1 | cut -d'"' -f4)
        echo -e "${GREEN}  ✓ Версия: ${VERSION}${NC}"
    fi
else
    echo -e "${RED}✗ package.json НЕ НАЙДЕН!${NC}"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Проверка Git
echo "🔧 Проверка Git..."
if command -v git &> /dev/null; then
    echo -e "${GREEN}✅ Git установлен${NC}"
    GIT_VERSION=$(git --version)
    echo -e "${GREEN}  ${GIT_VERSION}${NC}"
else
    echo -e "${RED}✗ Git НЕ УСТАНОВЛЕН!${NC}"
    echo "  Установите: https://git-scm.com/downloads"
    ERRORS=$((ERRORS + 1))
fi
echo ""

# Проверка существующего .git
if [ -d ".git" ]; then
    echo -e "${YELLOW}⚠️  .git директория уже существует${NC}"
    
    if git remote -v &> /dev/null; then
        REMOTE=$(git remote get-url origin 2>/dev/null)
        if [ -n "$REMOTE" ]; then
            echo -e "${YELLOW}  Remote: ${REMOTE}${NC}"
            echo -e "${YELLOW}  Возможно репозиторий уже настроен${NC}"
        fi
    fi
    WARNINGS=$((WARNINGS + 1))
fi
echo ""

# Подсчёт файлов
echo "📊 Статистика..."
TOTAL_FILES=$(find . -type f -not -path "./node_modules/*" -not -path "./dist/*" -not -path "./.git/*" 2>/dev/null | wc -l)
TS_FILES=$(find . -name "*.ts" -o -name "*.tsx" -not -path "./node_modules/*" 2>/dev/null | wc -l)
JS_FILES=$(find . -name "*.js" -o -name "*.jsx" -not -path "./node_modules/*" -not -path "./dist/*" 2>/dev/null | wc -l)
MD_FILES=$(find . -name "*.md" -not -path "./node_modules/*" 2>/dev/null | wc -l)
echo "  Всего файлов: ${TOTAL_FILES}"
echo "  TypeScript: ${TS_FILES}"
echo "  JavaScript: ${JS_FILES}"
echo "  Markdown: ${MD_FILES}"
echo ""

# Итоги
echo "════════════════════════════════════════"
if [ $ERRORS -eq 0 ] && [ $WARNINGS -eq 0 ]; then
    echo -e "${GREEN}✅ ВСЁ ОТЛИЧНО! ГОТОВЫ К ЗАГРУЗКЕ!${NC}"
    echo ""
    echo "🚀 Следующий шаг:"
    echo "   ./quick-upload.sh"
elif [ $ERRORS -eq 0 ]; then
    echo -e "${YELLOW}⚠️  ${WARNINGS} предупреждений${NC}"
    echo ""
    echo "Можно загружать, но проверьте предупреждения"
    echo ""
    echo "🚀 Следующий шаг:"
    echo "   ./quick-upload.sh"
else
    echo -e "${RED}❌ ${ERRORS} критических ошибок!${NC}"
    echo -e "${YELLOW}⚠️  ${WARNINGS} предупреждений${NC}"
    echo ""
    echo "Исправьте ошибки перед загрузкой!"
fi
echo "════════════════════════════════════════"
echo ""

exit $ERRORS
