// Модуль для работы с Telegram аккаунтами пользователей
import { TelegramClient } from 'telegram';
import { StringSession } from 'telegram/sessions';
import type { TelegramAccount } from './types';

export class UserTelegramClient {
  private clients: Map<string, TelegramClient> = new Map();

  async initClient(account: TelegramAccount): Promise<TelegramClient> {
    if (this.clients.has(account.id)) {
      return this.clients.get(account.id)!;
    }

    const session = new StringSession(account.sessionString);
    const client = new TelegramClient(
      session,
      parseInt(account.apiId),
      account.apiHash,
      {
        connectionRetries: 5,
      }
    );

    await client.connect();
    this.clients.set(account.id, client);
    return client;
  }

  async sendMessage(
    accountId: string,
    account: TelegramAccount,
    chatId: string,
    message: string
  ): Promise<boolean> {
    try {
      const client = await this.initClient(account);
      await client.sendMessage(chatId, { message });
      return true;
    } catch (error) {
      console.error(`Failed to send message from account ${accountId}:`, error);
      return false;
    }
  }

  async sendBroadcast(
    accounts: TelegramAccount[],
    targetChats: string[],
    message: string,
    onProgress?: (sent: number, failed: number) => void
  ): Promise<{ sent: number; failed: number }> {
    let sent = 0;
    let failed = 0;

    for (const account of accounts) {
      if (!account.isActive) continue;

      for (const chatId of targetChats) {
        const success = await this.sendMessage(account.id, account, chatId, message);
        
        if (success) {
          sent++;
        } else {
          failed++;
        }

        if (onProgress) {
          onProgress(sent, failed);
        }

        // Задержка между сообщениями для избежания флуда
        await new Promise(resolve => setTimeout(resolve, 2000));
      }
    }

    return { sent, failed };
  }

  async disconnectClient(accountId: string): Promise<void> {
    const client = this.clients.get(accountId);
    if (client) {
      await client.disconnect();
      this.clients.delete(accountId);
    }
  }

  async disconnectAll(): Promise<void> {
    for (const [accountId] of this.clients) {
      await this.disconnectClient(accountId);
    }
  }
}

export const telegramClientManager = new UserTelegramClient();

// Функция для создания новой сессии (когда пользователь добавляет аккаунт)
export async function createTelegramSession(
  apiId: string,
  apiHash: string,
  phoneNumber: string,
  phoneCode: string,
  password?: string
): Promise<string> {
  const session = new StringSession('');
  const client = new TelegramClient(session, parseInt(apiId), apiHash, {
    connectionRetries: 5,
  });

  await client.start({
    phoneNumber: async () => phoneNumber,
    phoneCode: async () => phoneCode,
    password: async () => password || '',
    onError: (err) => {
      throw err;
    },
  });

  const sessionString = client.session.save() as unknown as string;
  await client.disconnect();

  return sessionString;
}
