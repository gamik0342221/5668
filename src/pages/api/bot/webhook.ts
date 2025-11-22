// Webhook для Telegram бота
import type { APIRoute } from 'astro';
import { webhookCallback } from 'grammy';
import { createBot } from '../../../lib/bot';

export const POST: APIRoute = async ({ request, locals }) => {
  const token = locals?.runtime?.env?.TELEGRAM_BOT_TOKEN || import.meta.env.TELEGRAM_BOT_TOKEN;
  
  if (!token) {
    return new Response(JSON.stringify({ error: 'Bot token not configured' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const bot = createBot(token);
    const callback = webhookCallback(bot, 'std/http');
    
    return await callback(request);
  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(JSON.stringify({ error: 'Internal server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
