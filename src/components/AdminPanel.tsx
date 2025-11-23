import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { toast } from 'sonner';
import { baseUrl } from '../lib/base-url';

interface User {
  telegramId: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  subscription: {
    active: boolean;
    plan?: string;
    expiresAt?: string;
  };
  isAdmin: boolean;
  createdAt: string;
}

interface Payment {
  id: string;
  userId: number;
  plan: string;
  amount: number;
  status: 'pending' | 'confirmed' | 'rejected';
  createdAt: string;
}

interface Stats {
  totalUsers: number;
  activeSubscriptions: number;
  pendingPayments: number;
  totalRevenue: number;
}

interface SubscriptionPlan {
  name: string;
  price: number;
  accountsLimit: number;
  messagesPerDay: number;
}

export function AdminPanel() {
  const [adminToken, setAdminToken] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);

  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [plans, setPlans] = useState<Record<string, SubscriptionPlan>>({});

  // Проверка авторизации
  useEffect(() => {
    const savedToken = localStorage.getItem('adminToken');
    if (savedToken) {
      setAdminToken(savedToken);
      setIsAuthenticated(true);
      loadData(savedToken);
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${baseUrl}/api/admin/auth`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token: adminToken }),
      });

      if (response.ok) {
        localStorage.setItem('adminToken', adminToken);
        setIsAuthenticated(true);
        toast.success('Успешная авторизация!');
        loadData(adminToken);
      } else {
        toast.error('Неверный токен администратора');
      }
    } catch (error) {
      toast.error('Ошибка авторизации');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    setAdminToken('');
    setIsAuthenticated(false);
    setStats(null);
    setUsers([]);
    setPayments([]);
  };

  const loadData = async (token: string) => {
    try {
      // Загрузка статистики
      const statsRes = await fetch(`${baseUrl}/api/admin/stats`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (statsRes.ok) {
        setStats(await statsRes.json());
      }

      // Загрузка пользователей
      const usersRes = await fetch(`${baseUrl}/api/admin/users`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (usersRes.ok) {
        setUsers(await usersRes.json());
      }

      // Загрузка платежей
      const paymentsRes = await fetch(`${baseUrl}/api/admin/payments`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (paymentsRes.ok) {
        setPayments(await paymentsRes.json());
      }

      // Загрузка тарифов
      const plansRes = await fetch(`${baseUrl}/api/admin/plans`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      if (plansRes.ok) {
        setPlans(await plansRes.json());
      }
    } catch (error) {
      console.error('Ошибка загрузки данных:', error);
    }
  };

  const confirmPayment = async (paymentId: string) => {
    try {
      const response = await fetch(`${baseUrl}/api/admin/payments/${paymentId}/confirm`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
        },
      });

      if (response.ok) {
        toast.success('Платеж подтвержден!');
        loadData(adminToken);
      } else {
        toast.error('Ошибка подтверждения платежа');
      }
    } catch (error) {
      toast.error('Ошибка при подтверждении платежа');
    }
  };

  const rejectPayment = async (paymentId: string) => {
    try {
      const response = await fetch(`${baseUrl}/api/admin/payments/${paymentId}/reject`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
        },
      });

      if (response.ok) {
        toast.success('Платеж отклонен');
        loadData(adminToken);
      } else {
        toast.error('Ошибка отклонения платежа');
      }
    } catch (error) {
      toast.error('Ошибка при отклонении платежа');
    }
  };

  const updatePlan = async (planKey: string, updates: Partial<SubscriptionPlan>) => {
    try {
      const response = await fetch(`${baseUrl}/api/admin/plans/${planKey}`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updates),
      });

      if (response.ok) {
        toast.success('Тариф обновлен!');
        loadData(adminToken);
      } else {
        toast.error('Ошибка обновления тарифа');
      }
    } catch (error) {
      toast.error('Ошибка при обновлении тарифа');
    }
  };

  const toggleAdmin = async (userId: number) => {
    try {
      const response = await fetch(`${baseUrl}/api/admin/users/${userId}/toggle-admin`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${adminToken}`,
        },
      });

      if (response.ok) {
        toast.success('Права обновлены!');
        loadData(adminToken);
      } else {
        toast.error('Ошибка обновления прав');
      }
    } catch (error) {
      toast.error('Ошибка при обновлении прав');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-muted p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl text-center">🔐 Админ-панель</CardTitle>
            <CardDescription className="text-center">
              Введите токен администратора для доступа
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="adminToken">Токен администратора</Label>
                <Input
                  id="adminToken"
                  type="password"
                  placeholder="Введите токен..."
                  value={adminToken}
                  onChange={(e) => setAdminToken(e.target.value)}
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Токен указан в переменной окружения ADMIN_TOKEN
                </p>
              </div>
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Проверка...' : 'Войти'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">⚙️ Админ-панель</h1>
            <p className="text-muted-foreground">Управление ботом и пользователями</p>
          </div>
          <Button variant="outline" onClick={handleLogout}>
            Выйти
          </Button>
        </div>

        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Всего пользователей
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalUsers}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Активных подписок
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-green-600">{stats.activeSubscriptions}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Ожидают оплаты
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-600">{stats.pendingPayments}</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Общий доход
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{stats.totalRevenue}₽</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tabs */}
        <Tabs defaultValue="payments" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="payments">💰 Платежи</TabsTrigger>
            <TabsTrigger value="users">👥 Пользователи</TabsTrigger>
            <TabsTrigger value="plans">📋 Тарифы</TabsTrigger>
            <TabsTrigger value="settings">⚙️ Настройки</TabsTrigger>
          </TabsList>

          {/* Payments Tab */}
          <TabsContent value="payments" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Платежи</CardTitle>
                <CardDescription>Управление входящими платежами</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {payments.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Нет платежей
                    </p>
                  ) : (
                    payments.map((payment) => (
                      <div
                        key={payment.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">ID: {payment.userId}</span>
                            <Badge
                              variant={
                                payment.status === 'confirmed'
                                  ? 'default'
                                  : payment.status === 'pending'
                                  ? 'secondary'
                                  : 'destructive'
                              }
                            >
                              {payment.status === 'confirmed'
                                ? 'Подтвержден'
                                : payment.status === 'pending'
                                ? 'Ожидает'
                                : 'Отклонен'}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            Тариф: {payment.plan} • Сумма: {payment.amount}₽
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(payment.createdAt).toLocaleString('ru')}
                          </div>
                        </div>
                        {payment.status === 'pending' && (
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              onClick={() => confirmPayment(payment.id)}
                            >
                              ✓ Подтвердить
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => rejectPayment(payment.id)}
                            >
                              ✗ Отклонить
                            </Button>
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Пользователи</CardTitle>
                <CardDescription>Управление пользователями бота</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {users.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Нет пользователей
                    </p>
                  ) : (
                    users.map((user) => (
                      <div
                        key={user.telegramId}
                        className="flex items-center justify-between p-4 border rounded-lg"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">
                              {user.firstName} {user.lastName}
                            </span>
                            {user.username && (
                              <span className="text-sm text-muted-foreground">
                                @{user.username}
                              </span>
                            )}
                            {user.isAdmin && (
                              <Badge variant="destructive">Админ</Badge>
                            )}
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            ID: {user.telegramId}
                          </div>
                          {user.subscription.active && (
                            <div className="text-sm text-green-600">
                              Подписка: {user.subscription.plan} до{' '}
                              {user.subscription.expiresAt &&
                                new Date(user.subscription.expiresAt).toLocaleDateString('ru')}
                            </div>
                          )}
                        </div>
                        <Button
                          size="sm"
                          variant={user.isAdmin ? 'destructive' : 'default'}
                          onClick={() => toggleAdmin(user.telegramId)}
                        >
                          {user.isAdmin ? 'Снять права' : 'Сделать админом'}
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Plans Tab */}
          <TabsContent value="plans" className="space-y-4">
            {Object.entries(plans).map(([key, plan]) => (
              <Card key={key}>
                <CardHeader>
                  <CardTitle className="capitalize">{plan.name}</CardTitle>
                  <CardDescription>Настройки тарифа</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label>Цена (₽/мес)</Label>
                      <Input
                        type="number"
                        defaultValue={plan.price}
                        onChange={(e) => {
                          const price = parseInt(e.target.value);
                          if (price > 0) {
                            updatePlan(key, { price });
                          }
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Лимит аккаунтов</Label>
                      <Input
                        type="number"
                        defaultValue={plan.accountsLimit}
                        onChange={(e) => {
                          const accountsLimit = parseInt(e.target.value);
                          if (accountsLimit > 0) {
                            updatePlan(key, { accountsLimit });
                          }
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Сообщений/день</Label>
                      <Input
                        type="number"
                        defaultValue={plan.messagesPerDay}
                        onChange={(e) => {
                          const messagesPerDay = parseInt(e.target.value);
                          if (messagesPerDay > 0) {
                            updatePlan(key, { messagesPerDay });
                          }
                        }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Настройки системы</CardTitle>
                <CardDescription>Общие настройки бота</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold mb-2">🔒 Безопасность</h3>
                    <p className="text-sm text-muted-foreground">
                      Токен администратора хранится в переменных окружения Railway
                    </p>
                  </div>

                  <div className="p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold mb-2">💾 База данных</h3>
                    <p className="text-sm text-muted-foreground">
                      Используется встроенная база данных (JSON)
                    </p>
                  </div>

                  <div className="p-4 bg-muted rounded-lg">
                    <h3 className="font-semibold mb-2">🤖 Бот</h3>
                    <p className="text-sm text-muted-foreground">
                      Статус: Активен • Webhook настроен
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
