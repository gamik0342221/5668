import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Alert, AlertDescription } from './ui/alert';
import { Info, Shield, CreditCard, MessageSquare, Users } from 'lucide-react';

export function Instructions() {
  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <CardTitle>📚 Документация</CardTitle>
        <CardDescription>
          Полное руководство по использованию бота для рассылки
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Обзор</TabsTrigger>
            <TabsTrigger value="accounts">Аккаунты</TabsTrigger>
            <TabsTrigger value="broadcast">Рассылка</TabsTrigger>
            <TabsTrigger value="subscription">Подписка</TabsTrigger>
            <TabsTrigger value="admin">Админ</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <Info className="h-5 w-5" />
                Что такое этот бот?
              </h3>
              <p className="text-muted-foreground">
                Telegram бот для массовой рассылки сообщений через ваши собственные аккаунты. 
                Бот позволяет добавлять несколько Telegram аккаунтов и отправлять сообщения 
                в группы и каналы от их имени.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">🎯 Основные возможности</h3>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Добавление нескольких Telegram аккаунтов</li>
                <li>Создание и управление рассылками</li>
                <li>Отправка сообщений в группы и каналы</li>
                <li>Статистика отправленных сообщений</li>
                <li>Система подписок с разными тарифами</li>
                <li>Админ-панель для управления</li>
              </ul>
            </div>

            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                <strong>Важно:</strong> Используйте бот ответственно. Массовые рассылки 
                могут нарушать правила Telegram. Рекомендуется отправлять сообщения только 
                в группы, где вы являетесь участником или администратором.
              </AlertDescription>
            </Alert>
          </TabsContent>

          <TabsContent value="accounts" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <Users className="h-5 w-5" />
                Добавление аккаунтов
              </h3>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Шаг 1: Получите API credentials</h4>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>Перейдите на <a href="https://my.telegram.org" target="_blank" className="text-primary hover:underline">my.telegram.org</a></li>
                <li>Войдите с вашим номером телефона</li>
                <li>Перейдите в раздел "API development tools"</li>
                <li>Создайте новое приложение (если еще не создано)</li>
                <li>Скопируйте <strong>api_id</strong> и <strong>api_hash</strong></li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Шаг 2: Добавьте аккаунт в бот</h4>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>Откройте бот в Telegram</li>
                <li>Нажмите "➕ Добавить аккаунт"</li>
                <li>Введите API ID и API Hash</li>
                <li>Введите номер телефона аккаунта</li>
                <li>Введите код подтверждения из SMS</li>
                <li>Если требуется, введите пароль 2FA</li>
              </ol>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Ваши данные хранятся в зашифрованном виде. Session strings не передаются 
                третьим лицам.
              </AlertDescription>
            </Alert>
          </TabsContent>

          <TabsContent value="broadcast" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Создание рассылки
              </h3>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Процесс создания рассылки</h4>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>Нажмите "📨 Создать рассылку" в меню бота</li>
                <li>Введите текст сообщения</li>
                <li>Укажите целевые группы/каналы (через запятую)</li>
                <li>Подтвердите запуск рассылки</li>
              </ol>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Форматы целей рассылки</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><code>@channel_username</code> - публичный канал</li>
                <li><code>@group_username</code> - публичная группа</li>
                <li><code>-1001234567890</code> - приватная группа (ID)</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Ограничения</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Между отправками автоматическая задержка 2 секунды</li>
                <li>Количество сообщений в день зависит от тарифа</li>
                <li>Рассылка идет последовательно с каждого аккаунта</li>
              </ul>
            </div>

            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                <strong>Рекомендации:</strong> Не отправляйте спам. Используйте задержки 
                между сообщениями. Отправляйте только в группы, где вы состоите.
              </AlertDescription>
            </Alert>
          </TabsContent>

          <TabsContent value="subscription" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                Тарифы и оплата
              </h3>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">🟢 Базовый</CardTitle>
                  <CardDescription>1000₽/месяц</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• До 3 аккаунтов</li>
                    <li>• 100 сообщений/день</li>
                    <li>• Базовая поддержка</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">🟡 Премиум</CardTitle>
                  <CardDescription>3000₽/месяц</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• До 10 аккаунтов</li>
                    <li>• 500 сообщений/день</li>
                    <li>• Приоритетная поддержка</li>
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-base">🔴 Безлимит</CardTitle>
                  <CardDescription>7000₽/месяц</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Неограниченно аккаунтов</li>
                    <li>• Неограниченно сообщений</li>
                    <li>• VIP поддержка 24/7</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Как оплатить через СБП</h4>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>Выберите тариф в боте (команда /subscription)</li>
                <li>Нажмите на кнопку выбранного тарифа</li>
                <li>Получите ссылку для оплаты через СБП</li>
                <li>Откройте ссылку в приложении банка</li>
                <li>Подтвердите платеж</li>
                <li>Отправьте скриншот чека в бот</li>
                <li>Дождитесь подтверждения от администратора</li>
              </ol>
            </div>

            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Подписка активируется в течение 5-30 минут после оплаты. 
                Если подписка не активировалась, свяжитесь с поддержкой.
              </AlertDescription>
            </Alert>
          </TabsContent>

          <TabsContent value="admin" className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2 flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Админ-панель
              </h3>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Доступные команды</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li><code>/admin</code> - Открыть админ-панель</li>
                <li><strong>Статистика пользователей</strong> - Просмотр общей статистики</li>
                <li><strong>Платежи</strong> - Просмотр всех платежей</li>
                <li><strong>Подтвердить оплату</strong> - Активация подписки пользователя</li>
                <li><strong>Рассылка всем</strong> - Отправка сообщения всем пользователям</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-2">Подтверждение платежей</h4>
              <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                <li>Пользователь отправляет скриншот оплаты</li>
                <li>Администратор получает ID платежа из системы</li>
                <li>Вводит ID в админ-панели</li>
                <li>Подписка активируется автоматически</li>
              </ol>
            </div>

            <Alert>
              <Shield className="h-4 w-4" />
              <AlertDescription>
                <strong>Безопасность:</strong> Права администратора можно установить только 
                напрямую в базе данных. Не предоставляйте доступ к админ-панели посторонним.
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
