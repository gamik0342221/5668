import type { APIRoute } from 'astro';
import { db } from '../../../../../lib/db';

function verifyAdmin(request: Request, locals: any): boolean {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader) return false;

  const token = authHeader.replace('Bearer ', '');
  const adminToken = locals?.runtime?.env?.ADMIN_TOKEN || import.meta.env.ADMIN_TOKEN;
  
  return token === adminToken;
}

export const POST: APIRoute = async ({ params, request, locals }) => {
  if (!verifyAdmin(request, locals)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const paymentId = params.paymentId;
    if (!paymentId) {
      return new Response(JSON.stringify({ error: 'Invalid payment ID' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const payment = await db.getPayment(paymentId);
    if (!payment) {
      return new Response(JSON.stringify({ error: 'Payment not found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Обновляем статус платежа
    await db.updatePayment(paymentId, { status: 'confirmed' });

    // Активируем подписку пользователю
    const expiresAt = new Date();
    expiresAt.setMonth(expiresAt.getMonth() + 1); // +1 месяц

    await db.updateUser(payment.userId, {
      subscription: {
        active: true,
        plan: payment.plan,
        expiresAt,
      },
    });

    // Отправляем уведомление пользователю через бот
    try {
      const botToken = locals?.runtime?.env?.TELEGRAM_BOT_TOKEN || import.meta.env.TELEGRAM_BOT_TOKEN;
      if (botToken) {
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: payment.userId,
            text: `✅ Ваш платеж подтвержден!\n\nТариф: ${payment.plan}\nДействует до: ${expiresAt.toLocaleDateString('ru')}\n\nСпасибо за покупку! 🎉`,
          }),
        });
      }
    } catch (error) {
      console.error('Error sending notification:', error);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error confirming payment:', error);
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
