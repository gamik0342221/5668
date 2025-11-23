import type { APIRoute } from 'astro';
import { SUBSCRIPTION_PLANS } from '../../../../lib/types';

function verifyAdmin(request: Request, locals: any): boolean {
  const authHeader = request.headers.get('Authorization');
  if (!authHeader) return false;

  const token = authHeader.replace('Bearer ', '');
  const adminToken = locals?.runtime?.env?.ADMIN_TOKEN || import.meta.env.ADMIN_TOKEN;
  
  return token === adminToken;
}

export const PATCH: APIRoute = async ({ params, request, locals }) => {
  if (!verifyAdmin(request, locals)) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  try {
    const planKey = params.planKey as keyof typeof SUBSCRIPTION_PLANS;
    if (!planKey || !SUBSCRIPTION_PLANS[planKey]) {
      return new Response(JSON.stringify({ error: 'Invalid plan key' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const updates = await request.json();

    // Обновляем план (в реальном приложении здесь была бы база данных)
    // Для демонстрации просто возвращаем успех
    // В production нужно сохранять в БД и перезагружать конфигурацию

    return new Response(JSON.stringify({ success: true, plan: SUBSCRIPTION_PLANS[planKey] }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error updating plan:', error);
    return new Response(JSON.stringify({ error: 'Server error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
