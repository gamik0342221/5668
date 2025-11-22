// Настройка webhook для бота
import type { APIRoute } from 'astro';
import { createBot } from '../../../lib/bot';
import { baseUrl } from '../../../lib/base-url';

export const GET: APIRoute = async ({ url, locals }) => {
  const token = locals?.runtime?.env?.TELEGRAM_BOT_TOKEN || import.meta.env.TELEGRAM_BOT_TOKEN;
  
  if (!token) {
    return new Response(JSON.stringify({ error: 'Bot token not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const bot = createBot(token);
    
    // Получаем полный URL для webhook
    const webhookUrl = `${url.origin}${baseUrl}/api/bot/webhook`;
    
    // Устанавливаем webhook
    await bot.api.setWebhook(webhookUrl);
    
    return new Response(JSON.stringify({ 
      success: true, 
      webhookUrl,
      message: 'Webhook установлен успешно' 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Setup error:', error);
    return new Response(JSON.stringify({ 
      error: 'Ошибка установки webhook',
      details: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};

export const DELETE: APIRoute = async ({ locals }) => {
  const token = locals?.runtime?.env?.TELEGRAM_BOT_TOKEN || import.meta.env.TELEGRAM_BOT_TOKEN;
  
  if (!token) {
    return new Response(JSON.stringify({ error: 'Bot token not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const bot = createBot(token);
    await bot.api.deleteWebhook();
    
    return new Response(JSON.stringify({ 
      success: true,
      message: 'Webhook удален успешно' 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Delete webhook error:', error);
    return new Response(JSON.stringify({ 
      error: 'Ошибка удаления webhook',
      details: error instanceof Error ? error.message : 'Unknown error'
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
