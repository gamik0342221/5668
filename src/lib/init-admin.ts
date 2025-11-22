// Утилита для инициализации первого администратора
import { db } from './db';

/**
 * Инициализация администратора по Telegram ID
 * Используйте эту функцию для назначения первого администратора
 */
export async function initAdmin(telegramId: number) {
  const user = await db.getUser(telegramId);
  
  if (user) {
    await db.updateUser(telegramId, { isAdmin: true });
    console.log(`✅ User ${telegramId} is now an admin`);
  } else {
    console.log(`❌ User ${telegramId} not found. User must start the bot first.`);
  }
}

/**
 * Проверка и создание админа при первом запуске бота
 */
export async function checkAndSetInitialAdmin(telegramId: number) {
  const adminId = process.env.ADMIN_TELEGRAM_ID || import.meta.env.ADMIN_TELEGRAM_ID;
  
  if (adminId && parseInt(adminId) === telegramId) {
    const user = await db.getUser(telegramId);
    if (user && !user.isAdmin) {
      await db.updateUser(telegramId, { isAdmin: true });
      console.log(`✅ Initial admin ${telegramId} has been set`);
    }
  }
}
