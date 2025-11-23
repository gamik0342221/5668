// Простая база данных в памяти (для production используйте настоящую БД)
import type { User, TelegramAccount, BroadcastMessage, Subscription, Payment } from './types';

class Database {
  private users: Map<number, User> = new Map();
  private accounts: Map<string, TelegramAccount> = new Map();
  private broadcasts: Map<string, BroadcastMessage> = new Map();
  private subscriptions: Map<string, Subscription> = new Map();
  private payments: Map<string, Payment> = new Map();

  // Users
  async getUser(telegramId: number): Promise<User | undefined> {
    return this.users.get(telegramId);
  }

  async createUser(data: Omit<User, 'createdAt'>): Promise<User> {
    const user: User = {
      ...data,
      createdAt: new Date(),
    };
    this.users.set(data.telegramId, user);
    return user;
  }

  async updateUser(telegramId: number, data: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(telegramId);
    if (!user) return undefined;
    
    const updated = { ...user, ...data };
    this.users.set(telegramId, updated);
    return updated;
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  // Accounts
  async getAccount(id: string): Promise<TelegramAccount | undefined> {
    return this.accounts.get(id);
  }

  async getUserAccounts(userId: number): Promise<TelegramAccount[]> {
    return Array.from(this.accounts.values()).filter(acc => acc.userId === userId);
  }

  async createAccount(data: Omit<TelegramAccount, 'addedAt'>): Promise<TelegramAccount> {
    const account: TelegramAccount = {
      ...data,
      addedAt: new Date(),
    };
    this.accounts.set(data.id, account);
    return account;
  }

  async updateAccount(id: string, data: Partial<TelegramAccount>): Promise<TelegramAccount | undefined> {
    const account = this.accounts.get(id);
    if (!account) return undefined;
    
    const updated = { ...account, ...data };
    this.accounts.set(id, updated);
    return updated;
  }

  async deleteAccount(id: string): Promise<boolean> {
    return this.accounts.delete(id);
  }

  // Broadcasts
  async createBroadcast(data: Omit<BroadcastMessage, 'createdAt'>): Promise<BroadcastMessage> {
    const broadcast: BroadcastMessage = {
      ...data,
      createdAt: new Date(),
    };
    this.broadcasts.set(data.id, broadcast);
    return broadcast;
  }

  async getBroadcast(id: string): Promise<BroadcastMessage | undefined> {
    return this.broadcasts.get(id);
  }

  async updateBroadcast(id: string, data: Partial<BroadcastMessage>): Promise<BroadcastMessage | undefined> {
    const broadcast = this.broadcasts.get(id);
    if (!broadcast) return undefined;
    
    const updated = { ...broadcast, ...data };
    this.broadcasts.set(id, updated);
    return updated;
  }

  async getUserBroadcasts(userId: number): Promise<BroadcastMessage[]> {
    return Array.from(this.broadcasts.values()).filter(b => b.userId === userId);
  }

  // Subscriptions
  async createSubscription(data: Omit<Subscription, 'createdAt'>): Promise<Subscription> {
    const subscription: Subscription = {
      ...data,
      createdAt: new Date(),
    };
    this.subscriptions.set(data.id, subscription);
    return subscription;
  }

  async getSubscription(id: string): Promise<Subscription | undefined> {
    return this.subscriptions.get(id);
  }

  async updateSubscription(id: string, data: Partial<Subscription>): Promise<Subscription | undefined> {
    const subscription = this.subscriptions.get(id);
    if (!subscription) return undefined;
    
    const updated = { ...subscription, ...data };
    this.subscriptions.set(id, updated);
    return updated;
  }

  async getUserActiveSubscription(userId: number): Promise<Subscription | undefined> {
    return Array.from(this.subscriptions.values())
      .find(s => s.userId === userId && s.status === 'paid' && s.expiresAt && s.expiresAt > new Date());
  }

  // Payments
  async createPayment(data: Omit<Payment, 'createdAt'>): Promise<Payment> {
    const payment: Payment = {
      ...data,
      createdAt: new Date(),
    };
    this.payments.set(data.id, payment);
    return payment;
  }

  async getPayment(id: string): Promise<Payment | undefined> {
    return this.payments.get(id);
  }

  async updatePayment(id: string, data: Partial<Payment>): Promise<Payment | undefined> {
    const payment = this.payments.get(id);
    if (!payment) return undefined;
    
    const updated = { ...payment, ...data };
    this.payments.set(id, updated);
    return updated;
  }

  async getAllPayments(): Promise<Payment[]> {
    return Array.from(this.payments.values());
  }

  async getUserPayments(userId: number): Promise<Payment[]> {
    return Array.from(this.payments.values()).filter(p => p.userId === userId);
  }
}

export const db = new Database();
