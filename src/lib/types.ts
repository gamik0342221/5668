// Типы данных для бота

export interface User {
  telegramId: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  subscription: {
    active: boolean;
    expiresAt?: Date;
    plan?: 'basic' | 'premium' | 'unlimited';
  };
  isAdmin: boolean;
  createdAt: Date;
}

export interface TelegramAccount {
  id: string;
  userId: number; // ID владельца в нашей системе
  phoneNumber: string;
  sessionString: string; // Сессия Telegram
  apiId: string;
  apiHash: string;
  isActive: boolean;
  addedAt: Date;
  lastUsed?: Date;
}

export interface BroadcastMessage {
  id: string;
  userId: number;
  text: string;
  media?: {
    type: 'photo' | 'video' | 'document';
    fileId: string;
  };
  targetGroups: string[]; // ID или username групп
  accountIds: string[]; // ID аккаунтов для рассылки
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  sentCount: number;
  failedCount: number;
  createdAt: Date;
  completedAt?: Date;
}

export interface Subscription {
  id: string;
  userId: number;
  plan: 'basic' | 'premium' | 'unlimited';
  amount: number;
  paymentMethod: 'sbp';
  status: 'pending' | 'paid' | 'expired' | 'cancelled';
  createdAt: Date;
  paidAt?: Date;
  expiresAt?: Date;
}

export interface Payment {
  id: string;
  userId: number;
  amount: number;
  subscriptionId: string;
  status: 'pending' | 'completed' | 'failed';
  sbpLink?: string;
  createdAt: Date;
  completedAt?: Date;
}

export const SUBSCRIPTION_PLANS = {
  basic: {
    name: 'Базовый',
    price: 1000,
    duration: 30, // дней
    accountsLimit: 3,
    messagesPerDay: 100,
  },
  premium: {
    name: 'Премиум',
    price: 3000,
    duration: 30,
    accountsLimit: 10,
    messagesPerDay: 500,
  },
  unlimited: {
    name: 'Безлимит',
    price: 7000,
    duration: 30,
    accountsLimit: 999,
    messagesPerDay: 9999,
  },
} as const;
