import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Alert, AlertDescription } from './ui/alert';
import { Loader2, CheckCircle2, XCircle, Webhook, Trash2 } from 'lucide-react';
import { baseUrl } from '../lib/base-url';

interface SetupResponse {
  message: string;
  webhookUrl?: string;
  error?: string;
}

export function BotManager() {
  const [botToken, setBotToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [webhookUrl, setWebhookUrl] = useState('');

  const setupWebhook = async () => {
    if (!botToken) {
      setMessage({ type: 'error', text: 'Введите токен бота' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${baseUrl}/api/bot/setup`, {
        method: 'GET',
      });

      const data = await response.json() as SetupResponse;

      if (response.ok) {
        setMessage({ type: 'success', text: data.message });
        if (data.webhookUrl) {
          setWebhookUrl(data.webhookUrl);
        }
      } else {
        setMessage({ type: 'error', text: data.error || 'Ошибка настройки бота' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Ошибка подключения к серверу' });
    } finally {
      setLoading(false);
    }
  };

  const deleteWebhook = async () => {
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch(`${baseUrl}/api/bot/setup`, {
        method: 'DELETE',
      });

      const data = await response.json() as SetupResponse;

      if (response.ok) {
        setMessage({ type: 'success', text: data.message });
        setWebhookUrl('');
      } else {
        setMessage({ type: 'error', text: data.error || 'Ошибка удаления webhook' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Ошибка подключения к серверу' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>🤖 Управление ботом</CardTitle>
        <CardDescription>
          Настройка и управление Telegram ботом для рассылки
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="token">Токен бота</Label>
          <Input
            id="token"
            type="password"
            placeholder="1234567890:ABCdefGHIjklMNOpqrsTUVwxyz"
            value={botToken}
            onChange={(e) => setBotToken(e.target.value)}
            disabled={loading}
          />
          <p className="text-sm text-muted-foreground">
            Получите токен у{' '}
            <a
              href="https://t.me/BotFather"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              @BotFather
            </a>
          </p>
        </div>

        {message && (
          <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
            {message.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <XCircle className="h-4 w-4" />
            )}
            <AlertDescription>{message.text}</AlertDescription>
          </Alert>
        )}

        {webhookUrl && (
          <div className="p-4 bg-muted rounded-lg">
            <p className="text-sm font-medium mb-2">Webhook URL:</p>
            <code className="text-xs break-all">{webhookUrl}</code>
          </div>
        )}

        <div className="flex gap-2">
          <Button
            onClick={setupWebhook}
            disabled={loading || !botToken}
            className="flex-1"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Настройка...
              </>
            ) : (
              <>
                <Webhook className="mr-2 h-4 w-4" />
                Настроить Webhook
              </>
            )}
          </Button>

          {webhookUrl && (
            <Button
              onClick={deleteWebhook}
              disabled={loading}
              variant="destructive"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>

        <div className="pt-4 border-t">
          <h3 className="font-semibold mb-2">📋 Инструкция</h3>
          <ol className="text-sm space-y-2 list-decimal list-inside text-muted-foreground">
            <li>Создайте бота у @BotFather в Telegram</li>
            <li>Скопируйте токен бота</li>
            <li>Вставьте токен в поле выше</li>
            <li>Нажмите "Настроить Webhook"</li>
            <li>Найдите вашего бота в Telegram и начните работу командой /start</li>
          </ol>
        </div>

        <div className="pt-4 border-t">
          <h3 className="font-semibold mb-2">⚙️ Переменные окружения</h3>
          <p className="text-sm text-muted-foreground mb-2">
            Добавьте токен бота в файл .env:
          </p>
          <code className="block p-2 bg-muted rounded text-xs">
            TELEGRAM_BOT_TOKEN=ваш_токен_здесь
          </code>
        </div>
      </CardContent>
    </Card>
  );
}
